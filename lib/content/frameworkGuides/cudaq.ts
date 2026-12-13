import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth CUDA-Q guide for /frameworks/cuda-q. Every page in the references
// was opened on 13 December 2026. Every code example and every number
// described as "our run" was produced that day with cudaq 0.17.0 on Python
// 3.13, on a Linux machine with no GPU, using only the CPU simulators
// (qpp-cpu, density-matrix-cpu and stim). No GPU target, quantum computer or
// paid service was used, so nothing here claims to have run on them.

const DOCS = "https://nvidia.github.io/cuda-quantum/latest";

export const cudaqGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "cudaq 0.17.0 on Python 3.13, Linux without a GPU, CPU simulators only",
  sections: [
    {
      id: "cq-overview",
      heading: "What CUDA-Q is",
      paragraphs: [
        "CUDA-Q is NVIDIA's platform for programming quantum computers alongside GPUs and CPUs. The README of its GitHub repository describes it as the CUDA-Q Platform for hybrid quantum-classical computers, which enables integration and programming of quantum processing units, GPUs and CPUs in one system. The documentation home page calls it a programming model and toolchain for using quantum acceleration in heterogeneous computing. In practice that means two things you can use today: a way to write quantum programs in Python or C++, and a set of simulators, several of them built to run on NVIDIA GPUs, plus connections to quantum computers from a range of companies.",
        "The programming model differs from most frameworks on this site. In Qiskit, Cirq or pytket you build a circuit object and pass it around. In CUDA-Q you write a kernel: a Python function marked with @cudaq.kernel, or a C++ function, whose body contains the quantum operations. The kernel is compiled rather than interpreted line by line, so loops, conditions and calls to other kernels are part of the program, not instructions for building a circuit. The kernel specification says kernel bodies are written in a subset of the parent classical language, and the details of that subset are the source of most beginner errors.",
        "The other distinctive idea is the target. Where a kernel runs is set separately from the kernel itself, with cudaq.set_target or a command-line flag, so the same code can move from a CPU simulator on a laptop to a GPU simulator in a data centre to a quantum computer without changes to the kernel. The list of targets is long, and choosing the right one matters more in CUDA-Q than in most frameworks, because the simulators differ by orders of magnitude in what they can handle.",
        "This guide covers installation and platforms, writing kernels, arguments and loops, the bit order of results, the three ways to execute a kernel (sample, observe and run), composing kernels with adjoints and controls, the simulator targets, GPU options, noisy simulation, a stabilizer simulator that handles hundreds of qubits, a small variational example, quantum hardware, and the changes coming in future releases. Every example was run for this page on a machine with no GPU, and the output we quote is the output we got. The examples set a random seed, so if your version matches ours you should see the same counts.",
      ],
    },
    {
      id: "cq-install",
      heading: "Installing CUDA-Q, with or without a GPU",
      paragraphs: [
        "The Python package installs with pip install cudaq. Its PyPI page lists version 0.17.0, released on 16 November 2026, and requires Python 3.11 or later; the classifiers list Python 3.11 to 3.14. The description states that CUDA-Q is licensed under the Apache License 2.0, and the GitHub repository says the same. The page asks for pip version 24.0 or newer, and asks you to uninstall older packages named cuda-quantum, cudaq-quantum-cu11, cuda-quantum-cu12 or cuda-quantum-cu13 first, because the binary distributions can conflict.",
        "A GPU is optional. The PyPI page says CUDA-Q does not require a GPU to use, but some components are GPU-accelerated, and that on Linux an NVIDIA GPU on the host can be used without further installation steps. The package installs binaries compatible with CUDA 12.x or 13.x. The supported platforms are Linux on x86_64 and aarch64, and macOS on Apple silicon with CPU-only simulation; GPU-accelerated simulation requires Linux with a supported NVIDIA GPU. The page does not mention Windows.",
        "Multi-GPU simulation needs more. The PyPI page recommends Conda and gives a setup that installs CUDA from NVIDIA's Conda channel, and mpi4py, OpenMPI 5.0.3 or later and a C++ compiler from conda-forge. It warns that two OpenMPI environment variables must be set, OMPI_MCA_opal_cuda_support=true and OMPI_MCA_btl='^openib', or you may get a segmentation fault, and that installing from conda-forge on recent Python versions can also lead to segmentation faults, suggesting Python 3.11.10 or 3.12.7. None of that is needed to learn CUDA-Q on one machine.",
        "When we imported cudaq 0.17.0, it printed two warnings. One said that cudaq-logical is in preview and that its APIs may change substantially. The other said that the sample and observe algorithmic primitives will change in a future release and that existing code may require updates. The PyPI page explains the first: the cudaq package is a metapackage that selects a matching cudaq-core and a CUDA-specific frontend, plus cudaq-logical on Linux. The second is discussed at the end of this guide.",
      ],
    },
    {
      id: "cq-kernels",
      heading: "Your first kernel",
      paragraphs: [
        "A kernel is a function decorated with @cudaq.kernel. Inside it, cudaq.qubit() allocates one qubit and cudaq.qvector(n) allocates a register of n, as the page on building kernels describes. Gates are plain function names, h, x, ry, t and so on, applied to qubits or whole registers. Controlled versions of any gate are written by adding .ctrl, so x.ctrl(q[0], q[1]) is a CNOT with q[0] as the control; the same page notes that several controls are passed as a list. Measurement in the computational basis is mz, applied to one qubit or a register.",
        "You execute a kernel by passing it to a function such as cudaq.sample, rather than by calling it. The page on running your first program says that by default sample produces 1,000 shots, and that shots_count changes the number. The result prints as a dictionary-like list of bit strings and counts. It also has methods: most_probable() returns the most frequent bit string, and probability() returns the fraction of shots that gave a given one.",
        "cudaq.draw prints a text diagram of a kernel, useful for checking that loops and controls did what you meant. In our run of the Bell example on the default target, which was qpp-cpu because the machine had no GPU, the counts were 479 for 00 and 521 for 11 with seed 13. most_probable() returned 11, and probability(\"00\") returned 0.479. cudaq.set_random_seed fixes the simulator's random numbers, and running the example twice gave identical counts.",
        "The page on running kernels also explains a difference between simulators and hardware that is worth knowing early. On a simulator, the quantum state is built once and then sampled as many times as you ask. On a quantum computer the state collapses at each measurement, so it has to be rebuilt for every shot. Sampling 1,000 shots therefore costs a simulator little more than sampling one, while it costs real hardware a thousand runs.",
      ],
      code: [
        {
          title: "A Bell kernel, drawn and sampled",
          code: `import cudaq

@cudaq.kernel
def bell():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])      # CNOT: control q[0], target q[1]
    mz(q)

print(cudaq.get_target().name)          # qpp-cpu on a machine without a GPU
print(cudaq.draw(bell))

cudaq.set_random_seed(13)
counts = cudaq.sample(bell)              # 1000 shots by default
print(counts)
print(counts.most_probable(), counts.probability("00"))
print(cudaq.sample(bell, shots_count=10))`,
          note: "Our run printed qpp-cpu, the diagram with h on q0 and a control dot linked to x on q1, then { 00:479 11:521 }, then 11 0.479, then { 00:6 11:4 } for ten shots.",
        },
      ],
    },
    {
      id: "cq-args",
      heading: "Arguments, loops and the bit order",
      paragraphs: [
        "Kernels take arguments with type annotations, such as n: int or theta: float. The kernel specification says that entry-point kernels, the ones you pass to sample or observe, can only take classical types as input and return classical output, while kernels called from other kernels can also take quantum types such as a qubit or a register. The allowed classical types include scalars, lists of them, tuples and structures composed of valid CUDA-Q types; the Python examples use int, float, bool, list and a data class. The building-kernels page shows int, list[complex] and cudaq.State parameters, the last for starting a kernel from a state produced by another one.",
        "Classical control flow works inside kernels: the specification lists if, for and while. Our GHZ example uses an ordinary for loop over range(n - 1) to chain CNOTs, and sampling it with n = 5 gave 479 of 00000 and 521 of 11111 with seed 13. What does not work is anything that grows a list dynamically: the specification says vector-like variables cannot be default constructed and later filled, and its examples mark append in Python and push_back in C++ as not allowed. If ordinary Python code fails inside a kernel, the usual reason is that it uses something outside this subset.",
        "The bit order of sample results is the natural one: the first character is qubit 0. A kernel that flips only qubit 0 of two gave { 10:1000 }. That kernel also shows something else: it has no mz at all, yet sample still returned two-bit results. The page on executing kernels explains that when the explicit_measurements option is not set, sample reports final measurements for the qubits that remain live, and recommends measuring qubits explicitly if your program depends on a stable output format.",
        "The state vector is where care is needed. cudaq.get_state returns the simulator's state for a kernel without measurements. For the same flip of qubit 0, converting the state to a NumPy array gave [0, 1, 0, 0], with the amplitude at index 1, which means qubit 0 is the least significant bit. Indexing the state object directly, state[i] for i from 0 to 3, gave the amplitude at index 2 instead, with qubit 0 as the most significant bit. state.amplitude([1, 0]), which names each qubit's value in order, returned 1 as expected. This mismatch is reported on GitHub as issue 6065, opened on 9 December 2026 against CUDA-Q 0.17.0, which describes exactly this difference between integer indexing and NumPy conversion. Until it is resolved, use amplitude with explicit bit values, or check the order on a small example like this one, before relying on indices.",
      ],
      code: [
        {
          title: "Kernel arguments, loops and two views of the same state",
          code: `import numpy as np
import cudaq

@cudaq.kernel
def ghz(n: int):
    q = cudaq.qvector(n)
    h(q[0])
    for i in range(n - 1):              # ordinary loops work inside kernels
        x.ctrl(q[i], q[i + 1])
    mz(q)

cudaq.set_random_seed(13)
print(cudaq.sample(ghz, 5, shots_count=1000))

# Bit order: flip only qubit 0
@cudaq.kernel
def flip0():
    q = cudaq.qvector(2)
    x(q[0])

print(cudaq.sample(flip0))               # no mz: every qubit is measured
state = cudaq.get_state(flip0)
print(np.array(state))                   # NumPy view of the state
print([state[i] for i in range(4)])      # indexing the state directly
print(state.amplitude([1, 0]))           # amplitude of q0 = 1, q1 = 0`,
          note: "Our run printed { 00000:479 11111:521 }, then { 10:1000 }, then [0.+0.j 1.+0.j 0.+0.j 0.+0.j] from NumPy, [0j, 0j, (1+0j), 0j] from indexing, and (1+0j) from amplitude.",
        },
      ],
    },
    {
      id: "cq-observe",
      heading: "Expectation values with observe",
      paragraphs: [
        "Most variational algorithms need expectation values rather than counts, and CUDA-Q has a dedicated function for them. cudaq.observe takes a kernel, an operator and the kernel's arguments, and returns a result whose expectation() method gives the value. Operators are built from cudaq.spin, where spin.x(0), spin.y(0), spin.z(0) and spin.i(0) are Pauli operators on qubit 0, and you combine them with ordinary arithmetic: spin.z(0) * spin.z(1) is ZZ, and sums with real coefficients make a Hamiltonian.",
        "The page on running kernels explains an important difference from sample. For observe, shots_count defaults to -1, which gives an exact, analytic expectation value computed from the state. A positive shots_count gives an estimate from sampling instead. In our run, rotating one qubit by theta with ry and observing Z gave exactly 1 at theta = 0, essentially 0 at pi/2 and -1 at pi, and at theta = 1 it gave 0.5403023058681398, the value of cos(1) to every printed digit. With shots_count=1000 and seed 13 the estimate was 0.53, close but visibly noisy.",
        "Kernels passed to observe must not contain measurements, because measuring would collapse the state. The running-kernels page warns about this and shows an example that yields 0.0. In cudaq 0.17.0 the behaviour was stricter than the page describes: observe refused the kernel with RuntimeError and the message that kernels passed to observe cannot have measurements specified. Either way, the fix is the same. Keep a version of your kernel without mz for observe, or put the measurements in a separate kernel that calls it.",
      ],
      code: [
        {
          title: "Exact and sampled expectation values",
          code: `import numpy as np
import cudaq
from cudaq import spin

@cudaq.kernel
def rotate(theta: float):
    q = cudaq.qubit()
    ry(theta, q)                         # no measurement for observe

z = spin.z(0)
for theta in (0.0, np.pi / 2, np.pi):
    print(round(theta, 3), round(cudaq.observe(rotate, z, theta).expectation(), 6))

exact = cudaq.observe(rotate, z, 1.0).expectation()
print(exact, np.cos(1.0))

cudaq.set_random_seed(13)
print(cudaq.observe(rotate, z, 1.0, shots_count=1000).expectation())

@cudaq.kernel
def rotate_and_measure(theta: float):
    q = cudaq.qubit()
    ry(theta, q)
    mz(q)

try:
    cudaq.observe(rotate_and_measure, z, 1.0)
except RuntimeError as e:
    print(e)`,
          note: "Our run printed 0.0 1.0, 1.571 0.0 and 3.142 -1.0, then 0.5403023058681398 twice, then 0.53, and finally the RuntimeError message quoted in the text.",
        },
      ],
    },
    {
      id: "cq-run",
      heading: "Per-shot results and mid-circuit measurement with run",
      paragraphs: [
        "The third way to execute a kernel is cudaq.run. The page on running kernels says run executes a kernel many times and returns each individual result rather than aggregated counts. The kernel must return a value, and run returns a Python list with one entry per shot. The default shots_count for run is 100, not 1,000 as for sample. Supported return types are scalars such as bool, int and float, and custom data structures, which in Python must be data classes declared with slots=True.",
        "run is also the way to use mid-circuit measurement with classical feedback. Our example measures qubit 0 after a Hadamard and flips qubit 1 only if the result was 1, then returns the measurement of qubit 1. Over 1,000 shots, 508 returned 1, matching the expected half. The same logic written for sample failed in cudaq 0.17.0 with a RuntimeError whose message says that sample and sample_async no longer support kernels that branch on measurement results, and to use run or run_async instead. If you find an older tutorial that samples a kernel with an if on a measurement, this is why it no longer works.",
        "Returning a data class makes per-shot results readable. A Bell kernel returning a Pair of two booleans gave four Pair objects for four shots, each with a and b equal, which shows the correlation directly rather than through counts. The running-kernels page warns that run and run_async are supported on simulator targets and select hardware platforms, so check a hardware target's documentation before depending on them there.",
      ],
      code: [
        {
          title: "run, measurement feedback and data class results",
          code: `from dataclasses import dataclass
import cudaq

@cudaq.kernel
def coin() -> bool:
    q = cudaq.qubit()
    h(q)
    return mz(q)

cudaq.set_random_seed(5)
flips = cudaq.run(coin)                  # 100 shots by default
print(type(flips).__name__, len(flips), sum(flips))

# Branching on a measurement inside the kernel
@cudaq.kernel
def copy_bit() -> int:
    q = cudaq.qvector(2)
    h(q[0])
    if mz(q[0]):
        x(q[1])
    return mz(q[1])

ones = cudaq.run(copy_bit, shots_count=1000)
print(sum(ones), len(ones))

@cudaq.kernel
def copy_bit_sampled():
    q = cudaq.qvector(2)
    h(q[0])
    if mz(q[0]):
        x(q[1])
    mz(q[1])

try:
    cudaq.sample(copy_bit_sampled)
except RuntimeError as e:
    print(e)

# Returning a small data class from every shot
@dataclass(slots=True)
class Pair:
    a: bool
    b: bool

@cudaq.kernel
def bell_pair() -> Pair:
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])
    return Pair(mz(q[0]), mz(q[1]))

print(cudaq.run(bell_pair, shots_count=4))`,
          note: "Our run printed list 100 48, then 508 1000, then the RuntimeError message quoted in the text, then four Pair objects, two with both values True and two with both False.",
        },
      ],
    },
    {
      id: "cq-compose",
      heading: "Composing kernels, exporting them and running asynchronously",
      paragraphs: [
        "Kernels can call other kernels. The kernel specification distinguishes entry-point kernels, called from ordinary code, from pure-device kernels, called from inside other kernels, and says pure-device kernels can take quantum types as input. It also says all entry-point kernel arguments follow pass-by-value semantics. A kernel that works on qubits takes a cudaq.qview or cudaq.qubit parameter. Two helpers build new operations from existing kernels. cudaq.adjoint applies the inverse of a kernel, and cudaq.control applies a kernel controlled on other qubits, as the building-kernels page shows.",
        "In our example, a kernel that applies H and then T to a qubit, followed by cudaq.adjoint of the same kernel, returned the qubit to 0 in all 200 shots. A kernel that flips a qubit, applied through cudaq.control with two control qubits both set to 1, flipped the target in all 50 shots. Writing an operation once and getting its inverse and controlled versions for free is one of the advantages of the kernel model over building circuits by hand.",
        "cudaq.translate exports a kernel in another format. With format=\"openqasm2\" our Bell kernel came out as an OpenQASM 2.0 file headed by a comment saying it was generated by NVIDIA's nvq++ compiler, with register names var0 and var3 and the measurement written as one statement over the whole register. Asking for format=\"qir\" returned LLVM IR text instead. These exports are useful for checking what the compiler produced, or for moving a kernel to a tool that reads OpenQASM.",
        "Each execution function has an asynchronous version, such as sample_async, observe_async and run_async. The page on executing kernels explains that they let you run several kernels, parameter values or shares of the shots in parallel when you have several QPUs or GPUs, and notes that since multi-QPU platforms are not yet feasible, each QPU is emulated with a GPU. sample_async returned an AsyncSampleResult in our run, and calling get() on it gave the counts. On a machine with one CPU target this adds no speed, but it is the structure you would use on a multi-GPU system.",
      ],
      code: [
        {
          title: "Adjoint, control, OpenQASM export and an asynchronous sample",
          code: `import cudaq

@cudaq.kernel
def prepare(q: cudaq.qview):
    h(q[0])
    t(q[0])

@cudaq.kernel
def there_and_back():
    q = cudaq.qvector(1)
    prepare(q)
    cudaq.adjoint(prepare, q)            # undo prepare exactly
    mz(q)

print(cudaq.sample(there_and_back, shots_count=200))

@cudaq.kernel
def flip(q: cudaq.qubit):
    x(q)

@cudaq.kernel
def double_controlled():
    controls = cudaq.qvector(2)
    target = cudaq.qubit()
    x(controls)
    cudaq.control(flip, controls, target)
    mz(target)

print(cudaq.sample(double_controlled, shots_count=50))

@cudaq.kernel
def bell():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])
    mz(q)

print(cudaq.translate(bell, format="openqasm2"))

cudaq.set_random_seed(13)
future = cudaq.sample_async(bell, shots_count=100)
print(type(future).__name__)
print(future.get())`,
          note: "Our run printed { 0:200 }, then { 1:50 }, then the OpenQASM 2.0 text described in this section, then AsyncSampleResult and { 00:48 11:52 }.",
        },
      ],
    },
    {
      id: "cq-targets",
      heading: "Choosing a simulator target",
      paragraphs: [
        "The page on circuit simulation backends lists the simulators in five groups. State vector: qpp-cpu for testing and small applications on a CPU, nvidia as the general-purpose default on a single GPU, which also does trajectory simulation of noisy circuits, and nvidia with the mgpu option for large-scale simulation across multiple GPUs and nodes. Tensor network: tensornet for shallow, low-entanglement and wide circuits, computed exactly on multiple GPUs, and tensornet-mps and fermioniq, matrix product state simulators for approximate simulation on a single GPU. Multi-QPU: nvidia with the mqpu option, for asynchronous parallel execution across simulated QPUs. Noisy: trajectory simulation, density-matrix-cpu, stim for error-correction simulation on a CPU, and custabilizer for the same on a GPU. Photonics: orca-photonics on a CPU. The same table gives a rough scale for each: under 28 qubits for qpp-cpu, under 33 for nvidia on one GPU in single precision, 33 and more with mgpu, under 14 for density-matrix-cpu, hundreds for the matrix product state simulators and thousands for tensornet, stim and custabilizer.",
        "If you do not choose, CUDA-Q chooses for you. The running-kernels page says the default target is nvidia if a GPU is detected and qpp-cpu otherwise. On our machine without a GPU, get_target().name returned qpp-cpu, and cudaq.set_target(\"nvidia\") failed with RuntimeError: Target 'nvidia' requires an NVIDIA GPU, but none was detected on this host. The state vector page notes that the qpp-cpu target performs poorly for all but the smallest simulations, and that a target set in your code overrides the --target command-line flag.",
        "To see what poorly means on a CPU, we timed sampling a GHZ kernel 1,000 times on qpp-cpu. Ten and sixteen qubits took well under a tenth of a second, twenty qubits about 1.4 seconds and twenty-two about 6.7 seconds. A state vector doubles with every qubit, so each additional qubit roughly doubles the work, and the CPU simulator reaches its practical limit quickly. That is the gap the GPU targets are built to fill. The running-kernels page reports its own comparison: sampling a 25-qubit GHZ kernel with one million shots was more than 35 times faster on a GPU, 0.77 seconds against 27.57 seconds on a CPU in its Python example. That figure is NVIDIA's measurement on its hardware, not ours.",
        "cudaq.get_targets() lists the targets your installation knows about. Ours listed simulators such as qpp-cpu, density-matrix-cpu and stim, and hardware or cloud names including braket, ionq, iqm, quantinuum, pasqal, quera, oqc, infleqtion, anyon, scaleway, qbraid and tii. GPU targets such as nvidia did not appear in the list on a machine without a GPU.",
      ],
      code: [
        {
          title: "Listing targets and timing the CPU simulator",
          code: `import time
import cudaq

print(sorted(t.name for t in cudaq.get_targets()))

try:
    cudaq.set_target("nvidia")
except RuntimeError as e:
    print(e)

@cudaq.kernel
def ghz(n: int):
    q = cudaq.qvector(n)
    h(q[0])
    for i in range(n - 1):
        x.ctrl(q[i], q[i + 1])
    mz(q)

for n in (10, 16, 20, 22):
    start = time.perf_counter()
    cudaq.sample(ghz, n, shots_count=1000)
    print(n, round(time.perf_counter() - start, 2), "seconds")`,
          note: "Our run printed the sorted target list described above, the RuntimeError for nvidia, and timings of about 0.07, 0.06, 1.41 and 6.71 seconds for 10, 16, 20 and 22 qubits. Your timings will depend on your machine.",
        },
      ],
    },
    {
      id: "cq-gpu",
      heading: "GPU options: precision, memory and multiple GPUs",
      paragraphs: [
        "We had no GPU, so this section reports what the documentation says rather than what we measured. The state vector page describes the nvidia target as single- and multi-GPU state-vector simulation accelerated with the cuStateVec library, version 1.14 or newer, and requiring an NVIDIA GPU and CUDA runtime libraries. It takes a precision option: fp32 for single precision and fp64 for double. In Python you select it with cudaq.set_target('nvidia', option='fp64'), and from the command line with --target nvidia --target-option fp64. The older target name nvidia-fp64 is deprecated in favour of this option.",
        "The page is not consistent about which precision is the default. Its Python and command-line sections label fp32 as the default, while its C++ section labels both the fp64 and the fp32 examples as the default. Set the option explicitly if your results depend on precision, and a variational optimisation that compares small energy differences usually does.",
        "Several environment variables tune the single-GPU simulator, and the page says they must be set before setting the target or importing cudaq. Among them, CUDAQ_FUSION_MAX_QUBITS controls how many qubits are fused into one dense gate, CUDAQ_MAX_GPU_MEMORY_GB limits the GPU memory allowed for the state vector and is unlimited by default, CUDAQ_MAX_CPU_MEMORY_GB sets how much CPU memory may be used for migrating the state vector and is 0 by default, which disables migration, and CUDAQ_FUSION_NUM_HOST_THREADS sets the number of CPU threads used for circuit processing, with a default of 8.",
        "Beyond one GPU there are two different ideas, and their names are easy to mix up. The mgpu option is for simulations whose state vector cannot fit in one GPU's memory; you enable it with option='mgpu,fp64' or the matching command-line option and launch the program with mpiexec, and the page says the number of processes and nodes should always be a power of 2 and that an MPI installation is required. The mqpu option runs several independent simulations at once, one per GPU, which is what the asynchronous functions use to evaluate many circuits or parameter values in parallel. The first makes one simulation bigger; the second runs more simulations at the same time.",
      ],
    },
    {
      id: "cq-noise",
      heading: "Noisy simulation",
      paragraphs: [
        "CUDA-Q models noise with a cudaq.NoiseModel that you pass to sample or observe with the noise_model argument. The noisy simulation example in the documentation uses the density-matrix-cpu target and builds the model from channel classes: DepolarizationChannel, BitFlipChannel, PhaseFlipChannel, AmplitudeDampingChannel and KrausChannel for your own Kraus operators. add_channel attaches a channel to a gate on specific qubits, as in add_channel(\"x\", [0], channel), and add_all_qubit_channel attaches it to a gate on every qubit, as the noisy simulators page shows.",
        "Our first attempt at two-qubit noise failed in an instructive way. Attaching DepolarizationChannel to the controlled X on qubits 0 and 1 raised RuntimeError: Dimension mismatch - kraus_channel with dimension = 2 on 2 qubits. DepolarizationChannel is a one-qubit channel. cudaq 0.17.0 also provides Depolarization1 and Depolarization2, and Depolarization2 with probability 0.05 on the pair worked, applying to the controlled X because the noise is attached to the x gate on those qubits.",
        "With that noise, our Bell kernel gave 499 of 00, 12 of 01, 9 of 10 and 480 of 11 out of 1,000 shots with seed 13, compared with 479 and 521 and nothing else without noise. The ZZ correlation, which is exactly 1 for a perfect Bell state, fell to 0.9466666666666661 with noise, computed exactly from the density matrix. We also added a bit-flip channel with probability 0.1 after every Hadamard and saw no effect at all: 505 and 495, still only 00 and 11. That is correct, not a bug, because a Hadamard on 0 produces the state |+>, which an X gate leaves unchanged. Where you put noise matters as much as how much you add.",
        "Density matrices grow even faster than state vectors, so density-matrix-cpu is for small circuits; the simulation backends table puts its range at under 14 qubits. For larger ones, the noisy simulators page describes trajectory simulation: the nvidia, tensornet and tensornet-mps targets support noisy simulation using the quantum trajectory method, which samples random error events instead of tracking the full density matrix. The page says the error scales as one over the square root of the number of trajectories, and its examples show a noisy expectation value of -0.810546875 with 1,024 trajectories and -0.800048828125 with 8,192 on the nvidia target. Its table also shows which kinds of channels each target supports: nvidia supports both unitary mixtures such as depolarization and general channels such as amplitude damping, while tensornet supports only unitary mixtures.",
      ],
      code: [
        {
          title: "Depolarizing noise on a Bell state",
          code: `import cudaq
from cudaq import spin

cudaq.set_target("density-matrix-cpu")

noise = cudaq.NoiseModel()
# Two-qubit depolarizing noise on every X gate acting on qubits 0 and 1,
# which includes the controlled X below
noise.add_channel("x", [0, 1], cudaq.Depolarization2(0.05))

@cudaq.kernel
def bell():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])
    mz(q)

cudaq.set_random_seed(13)
print(cudaq.sample(bell, shots_count=1000))
print(cudaq.sample(bell, shots_count=1000, noise_model=noise))

# A bit flip right after H changes nothing: |+> is unchanged by X
flip_after_h = cudaq.NoiseModel()
flip_after_h.add_all_qubit_channel("h", cudaq.BitFlipChannel(0.1))
print(cudaq.sample(bell, shots_count=1000, noise_model=flip_after_h))

@cudaq.kernel
def bell_state():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])

zz = spin.z(0) * spin.z(1)
print(cudaq.observe(bell_state, zz).expectation())
print(cudaq.observe(bell_state, zz, noise_model=noise).expectation())

try:
    bad = cudaq.NoiseModel()
    bad.add_channel("x", [0, 1], cudaq.DepolarizationChannel(0.05))
except RuntimeError as e:
    print(e)`,
          note: "Our run printed { 00:479 11:521 }, then { 00:499 01:12 10:9 11:480 }, then { 00:505 11:495 }, then 0.9999999999999998 and 0.9466666666666661, and finally the dimension mismatch error quoted in the text.",
        },
      ],
    },
    {
      id: "cq-stim",
      heading: "Hundreds of qubits with the stabilizer simulator",
      paragraphs: [
        "Not every circuit needs a full state vector. Circuits made only of Clifford gates, which include H, S, CNOT and the Pauli gates, can be simulated efficiently with the stabilizer method, and error-correction research is full of them. The simulation backends page lists stim, a stabilizer simulator for error-correction simulation on a CPU, and custabilizer for the same on a single GPU; the release notes for 0.17.0 describe custabilizer as a new backend for faster stabilizer simulation.",
        "On our machine, the same GHZ kernel that took 6.7 seconds at 22 qubits on qpp-cpu ran at 200 qubits on stim without any noticeable wait. With seed 13 and 100 shots it returned 54 strings of 200 zeros and 46 of 200 ones, the two outcomes a GHZ state should give. A state vector for 200 qubits could not be stored on any computer, so this is a case where choosing the right target is the difference between impossible and instant.",
        "The limitation is the one that makes it fast. A stabilizer simulator cannot handle non-Clifford gates such as T or arbitrary rotations in general, so a circuit with them belongs on a state vector, tensor network or other target. Use stim for error-correction codes, Clifford benchmarks and large entangled states built from Clifford gates.",
      ],
      code: [
        {
          title: "A 200-qubit GHZ state on stim",
          code: `import cudaq

cudaq.set_target("stim")                 # stabilizer simulator, CPU only

@cudaq.kernel
def big_ghz(n: int):
    q = cudaq.qvector(n)
    h(q[0])
    for i in range(n - 1):
        x.ctrl(q[i], q[i + 1])
    mz(q)

cudaq.set_random_seed(13)
counts = cudaq.sample(big_ghz, 200, shots_count=100)
for bits, n in counts.items():
    print(bits[:8] + "...", len(bits), n)`,
          note: "Our run printed two lines: 11111111... 200 46 and 00000000... 200 54.",
        },
      ],
    },
    {
      id: "cq-vqe",
      heading: "A small variational example",
      paragraphs: [
        "Because observe returns an exact expectation value by default, a variational algorithm in CUDA-Q can be as simple as a Python function that calls observe and an optimiser from SciPy. Our example uses a two-qubit Hamiltonian with XX, YY, Z and constant terms, and an ansatz with one parameter: an X gate on qubit 0, a ry rotation on qubit 1 and a CNOT from qubit 1 to qubit 0. The energy function calls observe with the current parameter, and SciPy's COBYLA method minimises it.",
        "In our run, COBYLA reached an energy of -1.7488649123073787 at theta = 0.5943 after 24 evaluations. To check it, we converted the Hamiltonian to a matrix with to_matrix() and computed its lowest eigenvalue with NumPy, which was -1.7488649141752755. The two agree to eight decimal places, so this one-parameter ansatz can reach the ground state of this particular Hamiltonian.",
        "The documentation's table of contents marks the cudaq::optimizer and cudaq::gradient sections of the specification as deprecated, with their functionality moved to CUDA-Q libraries, which is one reason we used SciPy here. Using a standard optimiser also means the classical part of the algorithm is ordinary Python that you can test on its own, with CUDA-Q responsible only for the expectation values. On a GPU target, the same code would run each observe call on the GPU, and observe_async on an mqpu target could evaluate several parameter values at once for optimisers that need them.",
      ],
      code: [
        {
          title: "Minimising an energy with observe and SciPy",
          code: `import numpy as np
import cudaq
from cudaq import spin
from scipy.optimize import minimize

hamiltonian = (5.907 - 2.1433 * spin.x(0) * spin.x(1) - 2.1433 * spin.y(0) * spin.y(1)
               + 0.21829 * spin.z(0) - 6.125 * spin.z(1))

@cudaq.kernel
def ansatz(theta: float):
    q = cudaq.qvector(2)
    x(q[0])
    ry(theta, q[1])
    x.ctrl(q[1], q[0])

def energy(params):
    return cudaq.observe(ansatz, hamiltonian, float(params[0])).expectation()

result = minimize(energy, [0.0], method="COBYLA")
print(result.x, result.fun, result.nfev)

exact = np.linalg.eigvalsh(np.array(hamiltonian.to_matrix())).min()
print(exact)`,
          note: "Our run printed [0.5943] -1.7488649123073787 24, then -1.7488649141752755 for the exact lowest eigenvalue.",
        },
      ],
    },
    {
      id: "cq-hardware",
      heading: "Quantum hardware and cloud services",
      paragraphs: [
        "The backends page lists the quantum computers CUDA-Q can target, grouped by technology. Ion traps: IonQ and Quantinuum. Superconducting: Anyon Technologies, IQM, OQC and TII. Neutral atoms: Infleqtion, Pasqal and QuEra Computing. Photonics: ORCA Computing. It also lists Quantum Machines under quantum control systems, and three cloud services: Amazon Braket, Scaleway QaaS and qBraid. Each is selected with set_target and its own name, such as cudaq.set_target(\"ionq\") or cudaq.set_target(\"braket\").",
        "Each provider has its own account and options. The page on using hardware providers shows, for example, that the braket target chooses a device with a machine argument that takes its Amazon resource name and defaults to the SV1 simulator, that valid AWS credentials must be set first and that costs apply; that the anyon target reads credentials from a file named .anyon_config in your home directory and selects machines by name; and that jobs for the infleqtion target are handled by the Superstaq API, with a simulator as the default machine and a noise-sim method for noisy simulation. Our Amazon Braket guide explains Braket's account setup and prices.",
        "Before sending anything to hardware, check two things against that provider's page. First, which execution functions it supports: the running-kernels page says run is available only on simulators and select hardware platforms. Second, what the provider charges and which default machine the target uses, since the Braket target, for instance, defaults to a simulator rather than a quantum computer. Nothing in this guide was run on hardware or on any paid service.",
      ],
    },
    {
      id: "cq-changes",
      heading: "A fast-moving platform: versions and coming changes",
      paragraphs: [
        "CUDA-Q changes quickly, and several examples in this guide exist because behaviour has moved on from older documentation. The releases page describes 0.17.0 as adding a new EDEM package to help build DEMs dynamically for quantum error correction at scale, a separate cudaq-core package on PyPI with the runtime dependencies, a completely overhauled compiler configurability, performance improvements across the board, the new custabilizer backend for faster stabilizer simulation and a major update to the CUDA-Q Realtime APIs. It describes 0.16.0 as integrating CUDA-Q Logical 0.1.1, an open, extensible logical layer for fault-tolerant quantum computing, adding support for Python 3.14, improving quantum optimisation and qubit mapping, and adding static rotation synthesis.",
        "The warning printed on import is the one to plan around. In cudaq 0.17.0 it says that the sample and observe algorithmic primitives will change in a future release and that existing code may require updates. Two changes are already visible in this version, as our examples show: sample refuses kernels that branch on measurement results and points you to run, and observe refuses kernels that contain measurements. Writing new code in that style, with run for anything that needs per-shot or conditional results and measurement-free kernels for observe, should make future changes less painful.",
        "Two smaller points from our runs are worth repeating. The documentation can lag behind the code: the running-kernels page says observe on a kernel with measurements yields 0.0, while 0.17.0 raises an error, and the state vector page labels different precisions as the default for the nvidia target. And open issues exist for basic behaviour, such as the state indexing order reported in issue 6065. Pin the version of cudaq you use, record it with your results, and test small cases before trusting large ones.",
      ],
    },
    {
      id: "cq-checklist",
      heading: "A checklist before you rely on a CUDA-Q result",
      paragraphs: [
        "Target: do you know which target ran your code? Print cudaq.get_target().name. Without a GPU the default is qpp-cpu, with one it is nvidia, and the two can behave differently in precision and speed.",
        "Execution function: are you using sample for counts, observe for expectation values and run for per-shot or conditional results? Kernels for observe must have no measurements, and kernels that branch on measurements must use run.",
        "Shots: remember the defaults. sample uses 1,000, run uses 100, and observe is exact unless you give a positive shots_count.",
        "Kernel language: does your kernel use only the supported subset, with type-annotated arguments and no lists that grow inside the kernel?",
        "Bit order: sample strings put qubit 0 first. For state vectors, use amplitude with explicit bit values, or check the order on a small example, because NumPy conversion and direct indexing disagree in 0.17.0.",
        "Noise: is each channel the right size for the gate it is attached to, such as Depolarization2 for two-qubit gates, and is it attached where it can actually change the result?",
        "Precision: on GPU targets, have you set fp32 or fp64 explicitly rather than relying on a default the documentation describes inconsistently?",
        "Reproducibility: have you set cudaq.set_random_seed for sampled results, and recorded the cudaq version, given the changes announced for sample and observe?",
      ],
    },
  ],
  refs: [
    { label: "cudaq on PyPI", url: "https://pypi.org/project/cudaq/", note: "Version 0.17.0, released 16 November 2026, Apache 2.0, Python 3.11 or later, platforms, GPU and multi-GPU installation notes." },
    { label: "NVIDIA/cuda-quantum on GitHub", url: "https://github.com/NVIDIA/cuda-quantum", note: "Repository description, README, licence and link to the documentation." },
    { label: "CUDA-Q documentation home", url: `${DOCS}/index.html`, note: "How NVIDIA describes CUDA-Q and the sections of the documentation." },
    { label: "CUDA-Q documentation, Running your first CUDA-Q program", url: `${DOCS}/using/basics/run_kernel.html`, note: "sample, run and observe, their default shot counts, asynchronous versions, the default target and the GPU speed comparison." },
    { label: "CUDA-Q documentation, Executing kernels", url: `${DOCS}/using/examples/executing_kernels.html`, note: "sample, run, observe and get_state, implicit final measurements, and parallel execution." },
    { label: "CUDA-Q documentation, Building kernels", url: `${DOCS}/using/examples/building_kernels.html`, note: "Qubit allocation, kernel parameters, initial states, controlled operations and cudaq.control." },
    { label: "CUDA-Q specification, Quantum kernels", url: `${DOCS}/specification/cudaq/kernels.html`, note: "Allowed argument types, the language subset, control flow and calling kernels from kernels." },
    { label: "CUDA-Q documentation, CUDA-Q circuit simulation backends", url: `${DOCS}/using/backends/simulators.html`, note: "The table of simulator targets, what each is for and which processors it uses." },
    { label: "CUDA-Q documentation, State vector simulators", url: `${DOCS}/using/backends/sims/svsims.html`, note: "qpp-cpu, nvidia, precision options, setting targets and environment variables." },
    { label: "CUDA-Q documentation, Noisy simulators", url: `${DOCS}/using/backends/sims/noisy.html`, note: "Trajectory simulation, its accuracy and the channels each target supports." },
    { label: "CUDA-Q documentation, Noisy simulation example", url: `${DOCS}/examples/python/noisy_simulations.html`, note: "NoiseModel, channel classes, add_channel and the density-matrix-cpu target." },
    { label: "CUDA-Q documentation, CUDA-Q backends", url: `${DOCS}/using/backends/backends.html`, note: "The full list of simulators, quantum computers by technology and cloud services." },
    { label: "CUDA-Q documentation, Using quantum hardware providers", url: `${DOCS}/using/examples/hardware_providers.html`, note: "Targeting Amazon Braket, Anyon, Infleqtion and other providers, with credentials and options." },
    { label: "CUDA-Q documentation, Releases", url: `${DOCS}/releases.html`, note: "Highlights of the 0.17.0 and 0.16.0 releases." },
    { label: "NVIDIA/cuda-quantum issue 6065", url: "https://github.com/NVIDIA/cuda-quantum/issues/6065", note: "State indexing and NumPy conversion return amplitudes in different orders, reported against 0.17.0." },
  ],
};
