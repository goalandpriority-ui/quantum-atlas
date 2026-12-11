import type { GuideSection, Reference } from "@/lib/content/gatesGuide";

// Sources and guide text for /frameworks/compare. Every source below was
// opened and checked on 11 December 2026. The Bell-state code for all seven
// frameworks was also run that day in a clean Python environment, with the
// package versions listed in TESTED_VERSIONS.

export const TESTED_ON = "11 December 2026";

export const TESTED_VERSIONS: { pkg: string; version: string }[] = [
  { pkg: "qiskit", version: "2.6.3" },
  { pkg: "qiskit-aer", version: "0.18.4" },
  { pkg: "cirq-core", version: "1.7.0" },
  { pkg: "pennylane", version: "0.45.1" },
  { pkg: "amazon-braket-sdk", version: "1.128.2" },
  { pkg: "pytket", version: "2.18.5" },
  { pkg: "pytket-qiskit", version: "0.79.0" },
  { pkg: "qdk", version: "1.35.0" },
  { pkg: "cudaq", version: "0.17.0" },
];

export const R: Record<string, Reference> = {
  qiskitTranspiler: { label: "IBM Quantum documentation, Qiskit transpiler API", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/transpiler", note: "Transpilation rewrites a circuit to match a device’s topology and can optimise it; the preset stages are init, layout, routing, translation, optimization and scheduling." },
  qiskitPrimitives: { label: "IBM Quantum documentation, Introduction to primitives", url: "https://quantum.cloud.ibm.com/docs/guides/primitives", note: "Sampler and Estimator, and the IBM implementations used to run circuits on IBM QPUs." },
  qiskitQasm3: { label: "IBM Quantum documentation, OpenQASM 3 and the Qiskit SDK", url: "https://quantum.cloud.ibm.com/docs/en/qiskit/interoperate-qiskit-qasm3", note: "Exporting with dumps() and dump(), importing with loads() and load(); described as still exploratory." },
  cirqCircuits: { label: "Google Quantum AI, Cirq: Circuits", url: "https://quantumai.google/cirq/build/circuits", note: "A Moment is a set of operations in the same abstract time slice; a Circuit is a collection of Moments." },
  cirqInterop: { label: "Google Quantum AI, Cirq: Import/export circuits", url: "https://quantumai.google/cirq/build/interop", note: "OpenQASM 2.0 and 3.0 export, and an experimental importer that supports a subset of the specification." },
  cirqDevices: { label: "Google Quantum AI, Cirq: Google devices", url: "https://quantumai.google/cirq/google/devices", note: "Grid layout and nearest-neighbour connectivity of Google processors, and the note that device details come through a Google sponsor." },
  plCircuits: { label: "PennyLane documentation, Quantum circuits", url: "https://docs.pennylane.ai/en/stable/introduction/circuits.html", note: "Quantum functions, QNodes that bind a function to a device, built-in simulators and plugin devices." },
  plInterfaces: { label: "PennyLane documentation, Gradients and training", url: "https://docs.pennylane.ai/en/stable/introduction/interfaces.html", note: "Interfaces to NumPy with Autograd, PyTorch and JAX, and the note that TensorFlow support is no longer maintained from v0.44." },
  plImport: { label: "PennyLane documentation, Importing workflows", url: "https://docs.pennylane.ai/en/stable/introduction/importing_workflows.html", note: "Importing Qiskit circuits and OpenQASM 2.0 and 3.0 programs into PennyLane." },
  plQiskit: { label: "PennyLane-Qiskit plugin documentation", url: "https://docs.pennylane.ai/projects/qiskit/en/latest/index.html", note: "The qiskit.aer, qiskit.basicsim and qiskit.remote devices." },
  plCirq: { label: "PennyLane-Cirq plugin documentation", url: "https://docs.pennylane.ai/projects/cirq/en/latest/index.html", note: "Cirq simulator, mixed-state simulator, qsim and Pasqal devices for PennyLane." },
  xanaduPL: { label: "Xanadu, PennyLane", url: "https://www.xanadu.ai/products/pennylane/", note: "Describes PennyLane as Xanadu’s open-source Python framework for quantum application development." },
  sparse: { label: "Microsoft Learn, Sparse quantum simulator", url: "https://learn.microsoft.com/en-us/azure/quantum/sparse-simulator", note: "Stores only non-zero amplitudes, which can help when most amplitudes are zero." },
  braketDevices: { label: "AWS documentation, Amazon Braket supported regions and devices", url: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html", note: "QPUs from AQT, IonQ, IQM, QuEra and Rigetti, and the SV1 and DM1 simulators." },
  qiskitBraket: { label: "Qiskit-Braket provider repository", url: "https://github.com/amazon-braket/qiskit-braket-provider", note: "A provider to execute Qiskit programs on devices through Amazon Braket." },
  tketReadme: { label: "TKET repository", url: "https://github.com/CQCL/tket", note: "Describes TKET as a high-performance quantum compiler, and pytket and its extension packages." },
  tketDocs: { label: "Quantinuum documentation, TKET", url: "https://docs.quantinuum.com/tket/", note: "A quantum SDK and optimizing compiler, with placement and routing to meet device connectivity." },
  pytketQiskit: { label: "pytket-qiskit repository", url: "https://github.com/CQCL/pytket-qiskit", note: "Runs pytket circuits on IBM Quantum backends and simulators via Qiskit, and converts between the two circuit formats." },
  pytketQuantinuum: { label: "pytket-quantinuum repository", url: "https://github.com/Quantinuum/pytket-quantinuum", note: "Now limited to compilation and local emulation; job submission to devices uses the qnexus package." },
  qdkInstall: { label: "Microsoft Learn, Set up the Quantum Development Kit", url: "https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk", note: "The qdk Python package and its azure, qiskit, jupyter and ec extras." },
  qsharpOverview: { label: "Microsoft Learn, Introduction to the quantum programming language Q#", url: "https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview", note: "Q# as an open-source language with Qubit and Result types, hardware-agnostic qubit mapping and Python integration." },
  qsharpFunctors: { label: "Microsoft Learn, Functors in Q#", url: "https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/expressions/functorapplication", note: "The Adjoint and Controlled functors." },
  qre: { label: "Microsoft Learn, Introduction to the resource estimator", url: "https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation", note: "Estimates physical qubits and run time on a fault-tolerant machine; accepts Q#, Cirq, OpenQASM, QIR and logical counts." },
  mreset: { label: "Microsoft Learn, MResetEachZ operation", url: "https://learn.microsoft.com/en-us/qsharp/api/qsharp-lang/std.measurement/mreseteachz", note: "Measures each qubit in the Z basis and resets it to the zero state." },
  cudaq: { label: "NVIDIA CUDA-Q documentation", url: "https://nvidia.github.io/cuda-quantum/latest/index.html", note: "A programming model and toolchain for quantum acceleration in heterogeneous computing, in Python and C++." },
  cudaqSim: { label: "NVIDIA CUDA-Q documentation, Simulation backends (0.8.0)", url: "https://nvidia.github.io/cuda-quantum/0.8.0/using/backends/simulators.html", note: "The cuStateVec-accelerated nvidia target, its multi-GPU option and the CPU-only qpp-cpu target." },
  phase2: { label: "Miller et al., phase2: Full-State Vector Simulation of Quantum Time Evolution at Scale (2025)", url: "https://arxiv.org/abs/2504.17881", note: "Scaling to 40 qubits across 512 NVIDIA H100 GPUs with 32 TB of distributed memory." },
  pypiQiskit: { label: "PyPI, qiskit", url: "https://pypi.org/project/qiskit/", note: "Package metadata lists the Apache-2.0 licence." },
  pypiCirq: { label: "PyPI, cirq", url: "https://pypi.org/project/cirq/", note: "Package metadata lists the Apache-2.0 licence and the modules the package installs." },
  pypiPennylane: { label: "PyPI, pennylane", url: "https://pypi.org/project/pennylane/", note: "Package metadata lists the Apache-2.0 licence." },
  pypiBraket: { label: "PyPI, amazon-braket-sdk", url: "https://pypi.org/project/amazon-braket-sdk/", note: "Package metadata lists the Apache-2.0 licence." },
  pypiPytket: { label: "PyPI, pytket", url: "https://pypi.org/project/pytket/", note: "Package metadata lists the Apache 2 licence." },
  pypiQdk: { label: "PyPI, qdk", url: "https://pypi.org/project/qdk/", note: "Package classifiers list the MIT licence." },
  pypiCudaq: { label: "PyPI, cudaq", url: "https://pypi.org/project/cudaq/", note: "The package page; its metadata gives no licence field." },
};

export const compareGuide: GuideSection[] = [
  {
    id: "how-this-page-works",
    heading: "How this comparison works",
    paragraphs: [
      "This page compares seven quantum programming frameworks in pairs: Qiskit, Cirq, PennyLane, Amazon Braket, pytket, Q# with Microsoft’s Quantum Development Kit, and NVIDIA CUDA-Q. Each pair has its own section further down with who each framework suits, the same small circuit written in both, whether they can be used together, and a short bottom line. The guide sections first explain the ideas that decide most of those choices: how circuits move between frameworks, what compilation does, why simulation runs out of memory, how each framework reaches real hardware, and how to plan for error-corrected machines.",
      "Every factual statement about a framework comes from its own documentation, its code repository or its package listing, and each section names the pages it rests on. The ratings from 0 to 3 in the comparison tables are this site’s editorial judgement, not benchmark results, and they are labelled that way where they appear.",
      "The code is not copied from memory. On 11 December 2026 every Bell-state example on this page was run in a fresh Python environment with the package versions listed under “Tested versions”, and each produced the expected result of roughly half 00 and half 11. One example did not run as first written: the Q# version called an operation the current toolkit does not provide, so it was corrected and run again. Frameworks change quickly, so treat the versions as the date stamp on the code.",
    ],
  },
  {
    id: "installing",
    heading: "Installing them to try the examples",
    paragraphs: [
      "All seven install from the Python Package Index, so the quickest way to compare them is a fresh virtual environment and the examples on this page. These are the package names we installed for the tests: qiskit and qiskit-aer for Qiskit and its local simulator; cirq-core for Cirq’s core library; pennylane; amazon-braket-sdk, which includes the local simulator used in the Braket example; pytket together with pytket-qiskit, whose AerBackend runs the pytket example through Qiskit’s simulator; qdk for Q# from Python; and cudaq for CUDA-Q.",
      "A few details saved time. The Qiskit and pytket examples both need qiskit-aer, because the simulator is a separate package from the SDK. The cirq package on PyPI installs cirq-core together with modules such as cirq-google, cirq-ionq and cirq-pasqal; cirq-core alone was enough for the Bell example. Q# code runs from Python by passing it to qsharp.eval from the qdk package and then calling qsharp.run with a number of shots. CUDA-Q ran on a machine without a GPU by falling back to its CPU simulator, so you do not need NVIDIA hardware just to try it.",
      "Installing all seven in one environment worked, but the package manager did print a dependency warning about a shared library used by the AWS packages. For anything beyond a quick comparison, a separate environment for each framework avoids that kind of conflict and makes it clear which versions your results came from.",
    ],
  },
  {
    id: "seven-at-a-glance",
    heading: "The seven frameworks at a glance",
    paragraphs: [
      "Qiskit is IBM’s Python SDK. Its transpiler rewrites a circuit to match the topology of a specific device and can optimise it, working through stages called init, layout, routing, translation, optimization and scheduling. To run on IBM hardware, Qiskit uses primitives: Sampler, which samples the output register of a circuit, and Estimator, which computes expectation values of observables. IBM’s documentation describes its implementation of these primitives as the one used for running circuits on IBM QPUs.",
      "Cirq is Google Quantum AI’s Python library. Its central structure is the Moment, which the documentation defines as a collection of operations that all act during the same abstract time slice; a Circuit is a collection of Moments. Google’s processors lay qubits out on a grid with connectivity limited to horizontally or vertically adjacent qubits, and Cirq’s device pages describe that layout. Up-to-date device details come through a Google sponsor rather than a public list.",
      "PennyLane, from Xanadu, builds circuits as Python functions. A QNode wraps a quantum function and binds it to a device, which can be a simulator or hardware, and additional devices are installed as plugins. Its interfaces connect circuits to automatic differentiation in NumPy with Autograd, PyTorch and JAX. The documentation notes that TensorFlow support is no longer maintained from version 0.44.",
      "Amazon Braket is AWS’s quantum service, with a Python SDK. AWS’s device list at the time of review named QPUs from AQT, IonQ, IQM, QuEra and Rigetti, with QuEra’s Aquila listed as an analog Hamiltonian simulation device and the others as gate-based. Braket also offers local simulators in the SDK and the on-demand SV1 and DM1 simulators.",
      "pytket is the Python interface to TKET, which its repository describes as a high-performance quantum compiler that can optimise circuits for a wide range of architectures. Quantinuum’s documentation lists placement and routing to satisfy device connectivity among its tasks. Separate extension packages connect pytket to devices, simulators and other frameworks.",
      "Q# is Microsoft’s open-source quantum programming language, part of the Quantum Development Kit. It has types for qubits and measurement results, and the documentation says the compiler and runtime map program qubits to physical qubits, so the same code can run on different processors. The QDK’s Python package can embed and call Q# code, and its resource estimator works out how many physical qubits and how much time a program needs on a fault-tolerant machine.",
      "CUDA-Q is NVIDIA’s platform for hybrid quantum and classical computing. Its documentation describes a programming model and toolchain for heterogeneous systems of CPUs, GPUs and QPUs, with support for Python and C++, and a range of QPU hardware and high-performance simulators. Its nvidia simulation target is a state-vector simulator accelerated by the cuStateVec library.",
    ],
  },
  {
    id: "same-circuit",
    heading: "The same circuit in every framework",
    paragraphs: [
      "Each pair below shows the same program in both frameworks: put qubit 0 into an equal superposition with a Hadamard gate, entangle it with qubit 1 using a controlled-NOT, and measure both. The result is a Bell state, and repeated runs should give 00 about half the time and 11 the other half, never 01 or 10. That makes it a quick check that a framework is installed and working, and a fair way to compare how each one reads.",
      "When we ran the examples, each simulator returned that pattern: for example Qiskit’s Aer simulator gave 480 results of 00 and 520 of 11 out of 1,000 shots, and PennyLane’s exact simulator returned probabilities of 0.5, 0, 0 and 0.5. Counts from samplers vary from run to run, which is expected.",
      "The Q# example originally ended with an operation named MeasureEach, which the toolkit version we tested does not provide. It now uses MResetEachZ, which Microsoft’s reference describes as measuring each qubit in the Z basis and resetting it to the zero state. The CUDA-Q example ran correctly but printed a notice that its sample and observe functions will change in a future release, so check NVIDIA’s migration notes if you are reading this much later.",
    ],
  },
  {
    id: "reading-results",
    heading: "Reading the results: output formats and bit order",
    paragraphs: [
      "The Bell state hides one of the most common sources of confusion, because 00 and 11 read the same in either direction. To see how each framework orders its bits, we ran a second test on 11 December 2026: flip only qubit 0 with an X gate, leave qubit 1 alone, and measure both. Every framework reported the same physical outcome, but not in the same written form.",
      "Qiskit returned the bit string 01, because it writes qubit 0 as the rightmost bit. Braket returned 10 and CUDA-Q returned 10, with qubit 0 on the left. Cirq’s histogram returned the integer 2, which is the bit string 10 read as a binary number, and its raw measurement array was [1, 0]. pytket returned the tuple (1, 0). PennyLane returned the probabilities [0, 0, 1, 0], where the third entry stands for 10. Q# returned [One, Zero], an array of Result values in qubit order.",
      "So a result of 01 in Qiskit and 10 in Braket can describe exactly the same state. When you compare frameworks, move circuits between them or check a published result, confirm which end of the bit string is qubit 0 before you conclude that something has gone wrong.",
      "The output types differ too. Qiskit and Braket give counts keyed by bit strings, Cirq gives a histogram keyed by integers, pytket keys its counts with tuples of bits, PennyLane’s probs measurement gives exact probabilities from its default simulator, and CUDA-Q prints a compact table of bit strings and counts. CUDA-Q’s sample also used 1,000 shots when we did not set a number. These are small differences, but they are where most mistakes in comparison scripts come from.",
    ],
  },
  {
    id: "moving-circuits",
    heading: "Moving circuits between frameworks",
    paragraphs: [
      "OpenQASM is the common text format. Qiskit exports circuits to OpenQASM 3 with dumps and dump, and imports them with loads and load, which need an extra package; IBM describes this support as still exploratory. Cirq exports to OpenQASM 2.0 or 3.0, defaulting to 2.0, and its importer is labelled experimental and supports a subset of the specification, without classical control or arbitrary gate definitions. PennyLane imports OpenQASM 3.0, including control flow and mid-circuit measurements, and imports OpenQASM 2.0 through its Qiskit plugin.",
      "Direct converters and plugins often work better than text. PennyLane converts a Qiskit QuantumCircuit into a PennyLane quantum function with its Qiskit plugin installed, and its Qiskit and Cirq plugins let a PennyLane QNode run on Qiskit and Cirq simulators, and through the qiskit.remote device on any Qiskit backend. pytket-qiskit converts between pytket and Qiskit circuits and runs pytket circuits on IBM backends and simulators. The Qiskit-Braket provider lets Qiskit programs run on Braket devices, and the qdk package has a Qiskit extra that adds support for Qiskit versions 1 and 2.",
      "The practical rule is to keep one framework as the place where a circuit is written, and to treat every conversion as something to test. Gate sets differ, importers support subsets of each format, and a circuit that converts without an error can still change meaning if a gate is decomposed differently.",
    ],
  },
  {
    id: "compilation",
    heading: "What compilation does, and why results differ",
    paragraphs: [
      "Real devices only allow two-qubit gates between certain pairs of qubits and only support certain native gates. On Google’s grid processors, for instance, connectivity is limited to adjacent qubits, and Cirq’s device page notes that the controlled-Z gate is native on Willow processors. A compiler has to place the program’s qubits on physical qubits, insert swaps when two qubits that need to interact are not neighbours, and translate gates into the native set.",
      "Qiskit’s transpiler and TKET both do this, and both also optimise, trying to remove gates and shorten the circuit. Because each uses its own methods, the same circuit can come out with different gate counts and depth from each. pytket can import circuits from Qiskit and run them back through Qiskit, so comparing both on your own circuits is a practical step rather than a research project. Results depend on the circuit and the device, so a general claim that one compiler is better is less useful than a measurement on the work you actually do.",
    ],
  },
  {
    id: "simulation-memory",
    heading: "Why simulation runs out of memory",
    paragraphs: [
      "An exact state-vector simulator stores one complex amplitude for every possible bit string, which means 2 to the power n amplitudes for n qubits. At 16 bytes per amplitude in double precision, 20 qubits take 16 MiB, 30 qubits take 16 GiB, and 40 qubits take 16 TiB. Each extra qubit doubles the requirement, which is why the limit arrives suddenly.",
      "That arithmetic matches published large runs. The phase2 project reported scaling a full state-vector simulation to 40 qubits across 512 NVIDIA H100 GPUs using 32 TB of distributed memory. CUDA-Q’s nvidia target uses cuStateVec on a GPU, can also use host CPU memory once the state outgrows the GPU, and has a multi-GPU option that distributes the state vector across GPUs and nodes. On machines without a GPU, its default target is a CPU state-vector simulator.",
      "Other routes exist when the state vector is too large. Density-matrix simulators, such as Braket’s local braket_dm simulator and the Cirq mixed-state device in PennyLane, model noise, but they store a matrix of 2 to the n by 2 to the n entries, so they need more memory, not less, for the same qubit count. Microsoft’s sparse simulator stores only the non-zero amplitudes, which helps when most of them are zero. The right simulator depends on the circuit, and testing a smaller version first is the cheapest way to find out.",
    ],
  },
  {
    id: "hardware-access",
    heading: "How each framework reaches real hardware",
    paragraphs: [
      "Qiskit reaches IBM devices through IBM’s implementation of the Sampler and Estimator primitives. Cirq is the native interface for Google’s processors, and Google’s documentation points users to a Google sponsor for current device details. Braket is a single service in front of several vendors, which at the time of review were AQT, IonQ, IQM, QuEra and Rigetti.",
      "pytket reaches hardware through extensions. Its Quantinuum extension is now limited to compilation and local emulation, and submission to Quantinuum devices goes through the qnexus package. Q# programs reach hardware through Azure Quantum, which the qdk package’s azure extra connects to. PennyLane reaches hardware through device plugins, and its Qiskit plugin documents a route to IBM Cloud through the qiskit.remote device. CUDA-Q lists support for a range of QPU hardware alongside its simulators.",
      "Access, pricing and device lists change often, and some require accounts or approval. This page names what each framework’s documentation said at the time of review; check the provider before you plan a project around a particular machine.",
    ],
  },
  {
    id: "fault-tolerant-planning",
    heading: "Planning for error-corrected machines",
    paragraphs: [
      "Most useful algorithms will need error-corrected machines with many more physical qubits than exist today. Microsoft’s resource estimator, an open-source part of the QDK Python package, estimates how many physical qubits and how much time a program needs on specific hardware with a given error-correction scheme. It accepts programs written in Q#, Cirq, OpenQASM or QIR, as well as logical resource counts, and it reports the trade-off between qubit count and run time.",
      "This is the main reason to look at Q# even if you write most of your code elsewhere: a circuit built in Cirq or exported as OpenQASM can be estimated without rewriting it, and the estimate tells you how far an idea is from being practical.",
    ],
  },
  {
    id: "licences",
    heading: "Licences",
    paragraphs: [
      "All seven can be installed from the Python Package Index. At the time of review the package metadata listed the Apache-2.0 licence for qiskit, cirq, pennylane and amazon-braket-sdk, Apache 2 for pytket, and MIT for qdk. The cudaq package page gave no licence field, so check NVIDIA’s repository for the terms that apply to the parts you use. Using a cloud service or hardware is a separate agreement from the software licence.",
    ],
  },
  {
    id: "choosing",
    heading: "A simple way to choose",
    paragraphs: [
      "Start from the task, not the brand. If you are learning circuits and want a direct route to IBM devices, Qiskit is the natural first step. If your research is about qubit layout, timing and noise on grid hardware, Cirq makes those choices explicit. If you are training parameterised circuits with gradients, PennyLane is built around that. If you need several hardware vendors behind one account, Braket provides that. If compilation quality or moving circuits between tools is the bottleneck, add pytket. If you want to know what an algorithm would cost on an error-corrected machine, use the resource estimator in Microsoft’s toolkit. If simulation speed on GPUs is the constraint, look at CUDA-Q.",
      "Most people end up using two of these, and the pairs below are the combinations that come up most often. Install the two you are considering, run the Bell example in each, and you will learn more about which one suits you in ten minutes than from any table.",
    ],
  },
];

export const COMPARE_GUIDE_REFERENCES: Reference[] = [
  R.qiskitTranspiler, R.qiskitPrimitives, R.qiskitQasm3, R.cirqCircuits, R.cirqInterop, R.cirqDevices,
  R.xanaduPL, R.plCircuits, R.plInterfaces, R.plImport, R.plQiskit, R.plCirq, R.braketDevices, R.qiskitBraket,
  R.tketReadme, R.tketDocs, R.pytketQiskit, R.pytketQuantinuum, R.qdkInstall, R.qsharpOverview,
  R.qsharpFunctors, R.qre, R.mreset, R.cudaq, R.cudaqSim, R.phase2, R.sparse,
  R.pypiQiskit, R.pypiCirq, R.pypiPennylane, R.pypiBraket, R.pypiPytket, R.pypiQdk, R.pypiCudaq,
];
