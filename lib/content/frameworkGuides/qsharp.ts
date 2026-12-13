import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth Q# guide for /frameworks/q-sharp. Every documentation page in the
// references was opened on 13 December 2026. Every code example and every
// number described as "our run" was produced that day with the qdk 1.35.0
// Python package on Python 3.13, with qiskit 2.6.3 for the Qiskit example.
// The VS Code extension, the GPU simulator and Azure Quantum hardware were not
// used, so nothing here claims to have run them.

const LEARN = "https://learn.microsoft.com/en-us/azure/quantum";

export const qsharpGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "the qdk 1.35.0 Python package on Python 3.13",
  sections: [
    {
      id: "qs-overview",
      heading: "What Q# asks you to think about",
      paragraphs: [
        "Q# is a programming language made for quantum programs, not a Python library. Microsoft's overview calls it a high-level, open-source language for writing quantum programs, included in the Microsoft Quantum Development Kit, the QDK. Qubits have their own type, measurement outcomes have their own type, and the compiler checks rules that a Python library can only document: that a function cannot change a quantum state, that a qubit is clean when it is released, and that a program uses only the features a target machine supports. You pay for this with a second language to learn. You gain errors that appear when you compile rather than halfway through a long simulation.",
        "This guide follows a Q# program from start to finish: the shape of a program, qubits and their lifetime, measurement and bit order, operations and functions, the Adjoint and Controlled functors, running Q# from Python, a trap with random seeds, the simulators, noise, debugging and testing, target profiles for real hardware, resource estimation for future machines, running OpenQASM and Qiskit through the QDK, and Azure Quantum. Every example was run for this page, and the output quoted is the output we got.",
        "The overview lists four goals for the language. It should be hardware agnostic, with the compiler and runtime mapping program qubits to physical qubits. It should integrate quantum and classical computation. It should provide built-in operations for managing qubits. And it should respect the laws of physics, so that, for example, you cannot directly copy or read a qubit's state. Each of these shows up later as a rule the compiler enforces, which is why Q# can feel strict at first.",
        "There are two main ways in. The QDK overview lists the QDK extension for Visual Studio Code and the qdk Python package, and a third package, qdk-chemistry, for chemistry and materials science. The PyPI page for qdk 1.35.0, released on 10 December 2026, gives the licence as MIT, requires Python 3.10 or later, and lists extras for Jupyter, Azure, Qiskit and Cirq, plus an all option. The install guide recommends Python 3.11 and names the extension by its Marketplace ID, quantum.qsharp-lang-vscode. The development options page adds that the extension also runs in VS Code for the Web, which supports Q# but not Python, Qiskit or Cirq programs. One practical note from our run: the first time the Python package was imported it tried to contact a telemetry server. The package's own telemetry module says this can be switched off by setting the environment variable QDK_PYTHON_TELEMETRY to none, which is what we did for every example on this page.",
      ],
    },
    {
      id: "qs-program",
      heading: "The shape of a Q# program",
      paragraphs: [
        "A Q# program is a set of callables, and one of them is where execution starts. The overview states that every Q# program must have an entry point, that by default the compiler starts from an operation called Main if there is one, and that the @EntryPoint() attribute can mark any other operation as the starting point instead. Namespaces are optional. If you do not declare one, the compiler uses the file name, and each program can have only one namespace.",
        "The standard library is organised under Std, and you bring names into scope with import. The overview's shortened example begins with import Std.Measurement.*, which makes MResetZ available, and the debugging guide imports Std.Diagnostics.Fact. Many common gates, such as H, X, CNOT and T, and helpers such as ApplyToEach and MResetEachZ, were available in our runs without an import.",
        "Q# is statically typed. An operation declares its argument and return types, for example operation Bell() : (Result, Result), which takes nothing and returns a pair of measurement results. Unit plays the role of void. Variables declared with let cannot change; a variable that must change is declared with mutable and updated with set. In our run, a loop that added the numbers one to ten into a mutable variable with set n += i returned 55. These rules are familiar from other typed languages, and they matter more than usual here because the compiler uses them to decide what a program may do on hardware.",
        "For anything larger than a single file, the projects guide describes a Q# project as a folder with a qsharp.json manifest and a src folder of .qs files, where a manifest containing only an empty pair of braces is enough. Projects can depend on other projects on a drive or network share, or in a public GitHub repository, and the guide recommends pinning a GitHub dependency to a commit hash so that it cannot change under you. From Python, you point the compiler at a project with qsharp.init(project_root=...).",
      ],
    },
    {
      id: "qs-qubits",
      heading: "Qubits and their lifetime",
      paragraphs: [
        "Qubits are allocated with the use keyword: use q = Qubit() gives one, and use qs = Qubit[2] gives an array. The overview states that qubits are always allocated in the zero state. The allocation lasts until the end of the enclosing block, at which point the qubits are released.",
        "Release comes with a rule that surprises newcomers. The overview says qubits must be in the zero state when they are released, and that failing to reset a qubit results in a runtime error. We tested it with an operation that allocated a qubit, applied X and returned. The run stopped with the message: Qubit0 released while not in |0⟩ state. The reason given is hardware: a qubit handed back dirty can corrupt the next program that uses it. In practice you either call Reset, or ResetAll on an array, before the block ends, or you measure with an operation that resets as well.",
        "Those combined operations are the idiomatic way to finish. MResetZ measures a qubit in the Z basis and resets it in one step, and the overview uses it to shorten its first example. MResetEachZ does the same for an array and returns an array of results. Nearly every example on this page ends with one of them, which keeps the release rule satisfied without extra lines.",
      ],
    },
    {
      id: "qs-measure",
      heading: "Measurement, Result values and bit order",
      paragraphs: [
        "The overview describes three measurement operations. Measure measures one or more qubits in a chosen Pauli basis, PauliX, PauliY or PauliZ. M measures one qubit in the Z basis and is equivalent to Measure([PauliZ], [qubit]). MResetZ, from Std.Measurement, measures in Z and then resets. All of them return the Result type, whose two values are Zero and One.",
        "Result is not a Boolean and not an integer. To branch on an outcome you compare it, as in if M(q) == One, and from Python the values arrive as objects that print as Zero and One. In our runs a Q# tuple of two results became a Python tuple such as (Zero, Zero), and a Q# array became a Python list such as [One, One]. Converting them to strings, or comparing them with qsharp.Result values, makes counting straightforward.",
        "Bit order is the other thing to settle early. The debugging guide states that the output of DumpMachine uses big-endian ordering, and its example shows that the first qubit of an array is the leftmost character of each basis state. We confirmed it: after X on qs[0] of a two-qubit array, dump_machine printed a single basis state, |10⟩. This is the opposite of Qiskit, where qubit 0 is the rightmost bit. The same Bell-plus-X circuit written in Qiskit and run through the QDK's Qiskit backend returned keys 10 and 01, in Qiskit's own order, because that backend follows Qiskit's conventions. When you compare results across the two worlds, decide which convention each number is in before you read it.",
      ],
      code: [
        {
          title: "Reading a state and drawing a circuit",
          code: `from qdk import qsharp

qsharp.init()
qsharp.eval("use qs = Qubit[2]; X(qs[0]);")
print(qsharp.dump_machine())
# STATE:
# |10⟩: 1.0000+0.0000𝑖
qsharp.eval("ResetAll(qs);")

qsharp.eval("""
operation Bell() : (Result, Result) {
    use (a, b) = (Qubit(), Qubit());
    H(a);
    CNOT(a, b);
    return (MResetZ(a), MResetZ(b));
}
""")
print(qsharp.circuit("Bell()"))
# q_0    ── H ──── ● ──── M ──── |0〉 ──
#                  │      ╘════════════
# q_1    ───────── X ──── M ──── |0〉 ──
#                         ╘════════════`,
          note: "The |10⟩ shows qs[0] as the leftmost bit. The circuit drawing shows that MResetZ is a measurement followed by a reset to zero.",
        },
      ],
    },
    {
      id: "qs-callables",
      heading: "Operations, functions and determinism",
      paragraphs: [
        "Q# has two kinds of callable. The overview describes an operation as a quantum subroutine, a callable that can change the state of qubits. A function is purely classical. The page on operations and functions explains why the language keeps them apart: to guarantee that functions are deterministic, functions may only call other functions and may not call any operation. With that restriction a function can be evaluated as soon as its inputs are known, and never needs to be evaluated twice for the same input.",
        "The compiler enforces this, and the message is clear. We declared a function that applied H to a qubit, and compilation failed with the error: functions cannot call operations. The same page notes that apart from determinism there is little difference between the two. Both are first-class values, so they can be passed as arguments and returned from other callables, which is how library helpers such as ApplyToEach take the gate to apply as a parameter.",
        "The practical advice is to put as much logic as possible in functions: building angles, computing indices, checking inputs. Code that is a function cannot touch qubits, so it is easy to test and reason about, and the operations that remain are short and clearly quantum.",
      ],
    },
    {
      id: "qs-functors",
      heading: "Adjoint, Controlled and within-apply",
      paragraphs: [
        "Two features set Q# apart from most Python frameworks. The page on operations and functions describes characteristics that an operation declares in its signature. Adj means the operation supports the Adjoint functor, so the transformation it applies can be undone. Ctl means it supports the Controlled functor, so its execution can be conditioned on other qubits. A unitary operation is written with is Adj + Ctl. The callable declarations page shows an operation for the quantum Fourier transform declared this way, and explains that Adjoint ApplyQFT and Controlled ApplyQFT access the inverse and the controlled versions.",
        "You do not have to write those versions yourself in simple cases. The callable declarations page says that an operation supporting both functors also needs an implementation for both applied together, usually implicitly defined, meaning compiler-generated. In our run, an operation made of H followed by T and declared is Adj + Ctl had no hand-written inverse, yet applying it and then Adjoint of it returned the qubit to zero in all 200 shots. Controlled X with one control qubit set to one flipped the target in all 200 shots, which is CNOT written as a functor.",
        "The within-apply statement captures a common pattern: do something, apply an operation, then undo the first step. within { H(q); } apply { Z(q); } applies H, then Z, then the inverse of H. Since H Z H equals X, the qubit ends in one, and our run measured One in all 200 shots. The benefit goes beyond saving a line. The compiler generates the undo step from the first block, so it cannot drift out of step with it when the code is edited, and when the whole construct is controlled only the middle block needs the control.",
      ],
      code: [
        {
          title: "Functors without hand-written inverses",
          code: `from collections import Counter
from qdk import qsharp

qsharp.init()
qsharp.eval("""
operation Prep(q : Qubit) : Unit is Adj + Ctl {
    H(q);
    T(q);
}

operation Undo() : Result {
    use q = Qubit();
    Prep(q);
    Adjoint Prep(q);
    return MResetZ(q);
}

operation ControlledFlip() : (Result, Result) {
    use (c, t) = (Qubit(), Qubit());
    X(c);
    Controlled X([c], t);
    return (MResetZ(c), MResetZ(t));
}

operation Conjugate() : Result {
    use q = Qubit();
    within { H(q); } apply { Z(q); }
    return MResetZ(q);
}
""")

print(Counter(qsharp.run("Undo()", shots=200, seed=1)))            # Counter({Zero: 200})
print(Counter(qsharp.run("ControlledFlip()", shots=200, seed=1)))  # Counter({(One, One): 200})
print(Counter(qsharp.run("Conjugate()", shots=200, seed=1)))       # Counter({One: 200})`,
        },
      ],
    },
    {
      id: "qs-python",
      heading: "Running Q# from Python",
      paragraphs: [
        "The Python package is where most experiments happen. qsharp.init() starts a fresh compiler session; qsharp.eval compiles and runs Q# source, so a declaration becomes available to later calls and an expression returns its value. In our run qsharp.eval(\"1 + 2\") returned 3. qsharp.run takes an expression and a number of shots and returns a list with one result per shot. Calling init again discards everything declared so far, which is useful between experiments and confusing if you do it by accident.",
        "Declared operations can also be called from Python as Python objects. The resource estimation guide uses qdk.code.Main to refer to a Q# operation called Main, and the same works for any name. In our run, after declaring an operation Flip that applied X to n qubits, qdk.code.Flip(3) returned [One, One, One], and qsharp.run(code.Flip, 2, 3) ran it for two shots with the argument 3. This keeps Q# source in one place and the experiment logic in Python.",
        "The error checking described earlier happens inside these calls. A Q# compile error or runtime error raises qsharp.QSharpError in Python, and the message includes the Q# line and a caret under the problem, as our examples show. The C-style diagnostics are one of the more pleasant parts of the toolchain: when a dynamic Boolean was not allowed, for example, the error included a help line explaining that a value depending on a measurement result is not supported by the configured target profile.",
      ],
    },
    {
      id: "qs-seeds",
      heading: "Shots and seeds: a trap worth knowing",
      paragraphs: [
        "Reproducible sampling needs a seed, and the qdk package offers two ways to give one. Only one of them does what most people expect. qsharp.run accepts a seed argument. We ran a Bell operation for 1,000 shots twice with seed=5 and got exactly the same counts both times, 503 for Zero, Zero and 497 for One, One, while a run without a seed gave different counts. That is the behaviour to rely on.",
        "The package also has a function, set_quantum_seed, whose docstring says it sets the seed for the random number generator used for quantum measurements, and that this applies to all Q# code executed, compiled or estimated. We called it with 42 and ran the same 1,000-shot Bell experiment. Every one of the 1,000 shots came out Zero, Zero. With 7 instead, every shot came out One, One. The seed was evidently applied so that each shot started from the same random state, which makes the histogram useless as a sample. The same thing happened to our first noise experiment, which returned one outcome for all 1,000 shots until we noticed and removed the global seed.",
        "The lesson is simple and worth writing on a sticky note: for sampled results, pass seed to qsharp.run or to the OpenQASM run function, and do not use set_quantum_seed. If you have already called it, call set_quantum_seed(None) to go back to fresh randomness, which the docstring says will draw from entropy. If a histogram ever shows a single outcome where you expected a spread, check for a global seed before you look for a bug in the circuit.",
      ],
      code: [
        {
          title: "The right seed and the wrong one",
          code: `from collections import Counter
from qdk import qsharp

qsharp.init()
qsharp.eval("""
operation Bell() : (Result, Result) {
    use (a, b) = (Qubit(), Qubit());
    H(a);
    CNOT(a, b);
    return (MResetZ(a), MResetZ(b));
}
""")

print(Counter(qsharp.run("Bell()", shots=1000, seed=5)))
# Counter({(Zero, Zero): 503, (One, One): 497})
print(Counter(qsharp.run("Bell()", shots=1000, seed=5)))
# Counter({(Zero, Zero): 503, (One, One): 497})   same seed, same counts

qsharp.set_quantum_seed(42)
print(Counter(qsharp.run("Bell()", shots=1000)))
# Counter({(Zero, Zero): 1000})   every shot identical
qsharp.set_quantum_seed(None)`,
          note: "With set_quantum_seed(7) every shot was One, One instead. A fixed global seed gives each shot the same outcome.",
        },
      ],
    },
    {
      id: "qs-simulators",
      heading: "The simulators and their limits",
      paragraphs: [
        "The simulators page of the Python package lists four: a sparse simulator, a stabilizer simulator, a GPU simulator and a CPU simulator. The sparse simulator is the default for Q# and OpenQASM. The simulators overview explains that it represents states as sparse vectors, so it is fast for programs that generate few nonzero amplitudes. No qubit limit is stated for it; the cost depends on how many amplitudes your program actually creates.",
        "The stabilizer simulator, selected with type=\"stabilizer\" or \"clifford\", is built for a different kind of program. The overview says it simulates Clifford-dominated programs with thousands of qubits quickly, and the simulators page adds that it supports a limited number of non-Clifford operations, such as T gates and arbitrary-angle Pauli rotations, through branching, at a cost that can grow exponentially with their number. We ran the page's own example, H, T, H on one qubit, for 1,000 shots with seed 3. The stabilizer simulator gave 868 Zero and 132 One, and the sparse simulator gave 867 and 133. The exact probability of One is the square of the sine of π/8, about 0.146, so both are within sampling noise of the right answer.",
        "The GPU and CPU simulators are reached differently. The simulators page says they support Qiskit and QIR programs; Q# source is not among the inputs it lists for them. The overview gives the GPU simulator a limit of 27 qubits, best for programs of around 20 qubits with many shots, and says the CPU simulator scales to about 25 qubits and cannot run multiple shots in parallel. Both support noise models on any type of gate. We had no GPU and did not test either.",
      ],
      code: [
        {
          title: "The same circuit on two simulators",
          code: `from collections import Counter
from qdk.openqasm import run

src = """
include "stdgates.inc";
qubit[1] q;
bit[1] result;
h q[0];
t q[0];
h q[0];
result = measure q;
"""

print(Counter(str(r) for r in run(src, shots=1000, seed=3)))
# Counter({'[Zero]': 867, '[One]': 133})
print(Counter(str(r) for r in run(src, shots=1000, seed=3, type="stabilizer")))
# Counter({'[Zero]': 868, '[One]': 132})
# exact probability of One: sin^2(pi/8) = 0.1464`,
        },
      ],
    },
    {
      id: "qs-noise",
      heading: "Noise",
      paragraphs: [
        "There are two levels of noise control. The simple one is the noise argument of qsharp.run, which in version 1.35.0 accepts a tuple of three Pauli probabilities or one of the named classes BitFlipNoise, PhaseFlipNoise, DepolarizingNoise and PauliNoise. The PyPI page's own example passes noise=(0.005, 0.0, 0.0). The simulators page notes that the sparse simulator supports noise for Q# and OpenQASM programs but not for Qiskit programs.",
        "Our runs show how the forms relate. Printing DepolarizingNoise(0.01) displayed three equal probabilities of about 0.00333, so a depolarising rate is split evenly between X, Y and Z, which matches what the noise models guide says its set_depolarizing helper does. BitFlipNoise(0.05) displayed as (0.05, 0, 0), and with the same seed it produced exactly the same counts as the tuple (0.05, 0.0, 0.0), so the tuple is in the order X, Y, Z. On a Bell pair with 1,000 shots and seed 9, the depolarising noise produced 35 mismatched pairs and the bit-flip noise 192, against none without noise.",
        "The 192 is worth a second look. A five percent bit flip produced mismatches in about nineteen percent of shots, far more than five. The noise models guide explains that noise occurs after the source operation. In our Bell circuit each qubit passes through more than one operation, so it gets more than one chance to flip. When you report a noisy result, quote the error rate per operation you configured and the error you actually measured, because they are not the same number.",
        "For finer control the guide describes NoiseConfig, which sets noise per gate type, such as noise.t.z = 0.01 for a phase flip after one percent of T gates, or noise.cx.zi for a phase flip on the control of a CX. It also supports qubit loss, written with the parameter l, which models a qubit disappearing from a neutral-atom device. The guide's example runs a NoiseConfig on the stabilizer simulator through compiled QIR. qsharp.run also has a qubit_loss argument in its signature. We did not test NoiseConfig or qubit loss, so the guide stops at describing them.",
      ],
      code: [
        {
          title: "Three ways to say the same noise",
          code: `from collections import Counter
from qdk import qsharp

qsharp.init()
qsharp.eval("""
operation Bell() : (Result, Result) {
    use (a, b) = (Qubit(), Qubit());
    H(a);
    CNOT(a, b);
    return (MResetZ(a), MResetZ(b));
}
""")

for noise in [None, qsharp.DepolarizingNoise(0.01), qsharp.BitFlipNoise(0.05), (0.05, 0.0, 0.0)]:
    print(noise, Counter(qsharp.run("Bell()", shots=1000, seed=9, noise=noise)))
# None Counter({(Zero, Zero): 506, (One, One): 494})
# (0.0033333333333333335, 0.0033333333333333335, 0.0033333333333333335) Counter({(Zero, Zero): 487, (One, One): 478, (Zero, One): 19, (One, Zero): 16})
# (0.05, 0, 0) Counter({(Zero, Zero): 413, (One, One): 395, (One, Zero): 99, (Zero, One): 93})
# (0.05, 0.0, 0.0) Counter({(Zero, Zero): 413, (One, One): 395, (One, Zero): 99, (Zero, One): 93})`,
        },
      ],
    },
    {
      id: "qs-debug",
      heading: "Debugging and testing",
      paragraphs: [
        "On a simulator you can look inside the state, which is impossible on hardware. The debugging guide describes DumpMachine as a Q# function that prints the current state of the qubits without stopping the program, with each basis state's amplitude, probability and phase. From Python, dump_machine returns the same information as an object, with the qubit count and a sparse dictionary of amplitudes. The guide shows indexing it by basis state, so dump[2] is the amplitude of |10⟩ in a two-qubit system.",
        "For checks inside a program, the guide describes Fact, which takes a Boolean and a message and ends the program with that message if the Boolean is false, and CheckZero and CheckAllZero, which return true only when a qubit, or every qubit in an array, is in the zero state. The @Test() attribute turns a callable with no parameters into a unit test that appears in the Testing menu of VS Code.",
        "One warning from the same page matters for anyone heading to hardware. Callables from the Std.Diagnostics namespace are not compatible with QIR generation, so tests and state dumps belong in code you run on simulators. Keep them in separate operations, or behind a flag, so that the program you compile for a machine does not contain them.",
        "The circuit function in Python draws an operation as a text diagram, as in the measurement section above, which is the quickest way to check that loops and conditions produced the gates you meant. The QDK overview also lists a circuit editor among its features, which we did not test.",
      ],
    },
    {
      id: "qs-profiles",
      heading: "Target profiles: what real hardware allows",
      paragraphs: [
        "A Q# program can contain anything the language allows, but a quantum computer runs only what its control system supports. The QDK captures this with target profiles, described on the target profiles page as levels of QIR, the intermediate representation sent to hardware. Base is the most restrictive, for programs that do not use classical structures such as branches and loops. Adaptive RI adds if statements based on mid-circuit measurement results. Adaptive RIF adds floating-point numbers computed from measurement results. Adaptive adds loops based on measurement results, including repeat-until-success loops. Unrestricted can run all programs.",
        "The page also says which hardware supports which. In its table, IonQ and Rigetti targets use Base, and Quantinuum's H2 targets use Adaptive RI. It states that Azure Quantum has no Adaptive RIF or Adaptive targets at this time and that no current target supports Unrestricted, which exists so that complex programs can run on the local simulators. A profile is set in Python with init(target_profile=...), in Q# with an argument to @EntryPoint, or in qsharp.json.",
        "We tested the difference with a small operation that measures one qubit and flips another if the result is One. Under Base it failed to compile with the error: cannot use a dynamic bool value. Under Adaptive RI it compiled. Under Unrestricted, compiling for hardware failed with an error about unsupported runtime capabilities for code generation, which matches the page's statement that no target supports that profile. Set the profile of your intended machine from the start, and the compiler will tell you at once which parts of your program that machine cannot run.",
      ],
      code: [
        {
          title: "The same program under two profiles",
          code: `from qdk import TargetProfile, qsharp

source = """
operation Correct() : Result {
    use (a, b) = (Qubit(), Qubit());
    H(a);
    if MResetZ(a) == One { X(b); }
    return MResetZ(b);
}
"""

for profile in [TargetProfile.Base, TargetProfile.Adaptive_RI]:
    qsharp.init(target_profile=profile)
    try:
        qsharp.eval(source)
        qsharp.compile("Correct()")
        print(profile, "compiled")
    except qsharp.QSharpError as e:
        print(profile, [l.strip() for l in str(e).splitlines() if l.strip().startswith("x ")][0])
# Base x cannot use a dynamic bool value
# Adaptive_RI compiled`,
        },
      ],
    },
    {
      id: "qs-estimation",
      heading: "Resource estimation for future machines",
      paragraphs: [
        "Resource estimation is the feature most associated with the QDK. The introduction to the resource estimator says it determines how many physical qubits and how much time a quantum application needs on specific hardware with a given error correction scheme. Its inputs are an application, an architecture model of the hardware, an error correction and distillation model, and an error budget, the maximum error allowed on logical operations. It lists Q#, Cirq, OpenQASM, QIR, logical counts and custom applications as supported inputs.",
        "There are currently two versions, and the toolchain says so. The install guide documents a qdk.qre module and warns that the estimator in the VS Code extension will be deprecated soon. In our run, the older qsharp.estimate function still worked but printed a deprecation warning saying this version of QRE will be removed in a future release and pointing to qdk.qre. New work should use qdk.qre.",
        "For a test program on ten qubits with 180 T gates, the older estimator, with its defaults, used a qubit model called qubit_gate_ns_e3 with gate times of 50 nanoseconds and error rates of one in a thousand, the surface code, and an error budget of 0.001. It reported 30 algorithmic logical qubits, a code distance of 11, 242 physical qubits per logical qubit, eleven T factories, 78,540 physical qubits in total and a runtime of 836 microseconds. The new qdk.qre estimator, with the parameters from the install guide's example, an error rate of one in ten thousand, 100-nanosecond gates, 500-nanosecond measurements and a maximum error of 0.01, reported 4,190 physical qubits, a runtime of 950 microseconds and an error of about 0.004.",
        "The gap between the two answers is the lesson. The hardware model and the error budget dominate the result, and a physical error rate ten times lower makes a dramatic difference. An estimate is meaningful only together with its assumptions, so quote them every time you quote a qubit count. Before estimating, qsharp.logical_counts gives a cheap first look at what a program needs; for our program it reported 10 qubits, a T count of 180 and 10 measurements.",
      ],
      code: [
        {
          title: "Logical counts and a resource estimate",
          code: `import qdk
from qdk import qsharp
from qdk.qre import estimate
from qdk.qre.application import QSharpApplication
from qdk.qre.models import GateBased, RoundBasedFactory, SurfaceCode

qsharp.init()
qsharp.eval("""
operation Main() : Result[] {
    use qs = Qubit[10];
    for i in 0..9 { H(qs[i]); }
    for _ in 1..20 {
        for i in 0..8 { CNOT(qs[i], qs[i + 1]); T(qs[i + 1]); }
    }
    return MResetEachZ(qs);
}
""")

print(qsharp.logical_counts("Main()"))
# {'numQubits': 10, 'tCount': 180, 'rotationCount': 0, 'rotationDepth': 0, 'cczCount': 0, 'ccixCount': 0, 'measurementCount': 10}

app = QSharpApplication(qdk.code.Main)
arch = GateBased(error_rate=1e-4, gate_time=100, measurement_time=500)   # times in nanoseconds
results = estimate(app, arch, isa_query=SurfaceCode.q() * RoundBasedFactory.q(), max_error=0.01)
print(results.as_frame())
#    qubits                runtime     error
# 0    4190 0 days 00:00:00.000950  0.004005`,
        },
      ],
    },
    {
      id: "qs-interop",
      heading: "OpenQASM, Qiskit and other frameworks",
      paragraphs: [
        "The QDK is no longer only for Q#. The language support page lists Q#, OpenQASM, Qiskit, Cirq, Stim and PennyLane as supported by the Python package, with PennyLane available through conversion to QIR, and notes that Qiskit and Cirq are available only in the Python package, not in the VS Code extension. OpenQASM programs run with qdk.openqasm.run, which takes the same shots, seed and type arguments as the Q# run function; the simulator example earlier on this page used it.",
        "Qiskit circuits run through a Qiskit backend. The simulators page shows QSharpBackend().run(circuit, shots=...) for the sparse simulator, and a NeutralAtomBackend for the GPU and CPU simulators. In our run, a two-qubit Qiskit circuit with a Hadamard, a CNOT and an X on qubit 0 returned {'10': 503, '01': 497} from QSharpBackend with seed 4. The keys are in Qiskit's order, so results from this backend can be compared directly with Qiskit's own simulators. The page also notes that noise models are not supported for Qiskit programs on the sparse simulator.",
        "This flexibility changes how to think about choosing the QDK. You do not have to write Q# to use its resource estimator, its stabilizer simulator or its route to Azure Quantum. A team that already writes Qiskit or OpenQASM can add the QDK for those tools and keep its circuits as they are.",
      ],
      code: [
        {
          title: "A Qiskit circuit on the QDK simulator",
          code: `from qiskit import QuantumCircuit
from qdk.qiskit import QSharpBackend

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)
qc.x(0)
qc.measure([0, 1], [0, 1])

job = QSharpBackend().run(qc, shots=1000, seed=4)
print(job.result().get_counts())   # {'10': 503, '01': 497}`,
        },
      ],
    },
    {
      id: "qs-azure",
      heading: "Running on hardware through Azure Quantum",
      paragraphs: [
        "Hardware access goes through Azure Quantum, which its overview describes as Microsoft Azure's cloud quantum computing service. The overview names four hardware providers. IonQ offers trapped-ion machines with up to 36 fully connected qubits. Pasqal offers neutral-atom processors that operate at room temperature. Quantinuum offers trapped-ion systems with qubit reuse and mid-circuit measurement. Rigetti offers superconducting processors with fast gate times.",
        "The same page is clear about what is free and what is not. The QDK is free and open source, and you do not need an Azure account to use it. To run programs on Azure Quantum you need an Azure Quantum workspace, which needs an Azure subscription; the page mentions a free account for students and a pay-as-you-go subscription, and refers job costs to separate pricing and billing pages. Check those pages for current prices and credits before you submit anything, because hardware jobs are billed.",
        "Before submitting, match your program to the target's profile. From the target profiles page, IonQ and Rigetti targets accept Base programs only, so a program that branches on a measurement must be rewritten or sent to a Quantinuum target. Compiling with the right profile locally, as in the profiles section above, catches this for free. The development options page notes that both the VS Code extension and the Python package can submit jobs to Azure Quantum, with a workspace.",
      ],
    },
    {
      id: "qs-checklist",
      heading: "A checklist before you trust a result",
      paragraphs: [
        "Check the toolchain. Search results still surface older Q# tutorials. Current material uses the qdk Python package and the QDK extension; if a tutorial's setup steps do not match the install guide, follow the install guide.",
        "Check the seed. For sampled results pass seed to run. If a histogram shows one outcome for every shot, look for a set_quantum_seed call before you look for a bug.",
        "Check the bit order. DumpMachine puts the first qubit on the left. Qiskit, and the QDK's Qiskit backend, put qubit 0 on the right. Write down which convention each number uses.",
        "Check the profile. Compile with the target profile of the machine you intend to use. Base rejects any branch on a measurement result, and no hardware target accepts Unrestricted.",
        "Check the noise. A per-operation error rate is not the error you will measure. Report both, and remember that noise is applied after each operation, so deeper circuits suffer more.",
        "Check the estimate's assumptions. A resource estimate depends on the hardware model and the error budget. Quote the model, the error rate and the budget with every qubit count, and prefer the qdk.qre estimator, since the older one is deprecated.",
      ],
    },
  ],
  refs: [
    { label: "Microsoft Learn, Introduction to the quantum programming language Q#", url: `${LEARN}/qsharp-overview`, note: "Design goals, optional namespaces, Main and @EntryPoint, qubit allocation and the reset rule, Measure, M, MResetZ and Result." },
    { label: "Microsoft Learn, Build quantum solutions with the Microsoft Quantum Development Kit", url: `${LEARN}/qdk-main-overview`, note: "What the QDK contains: the VS Code extension, the qdk and qdk-chemistry packages, and its feature list." },
    { label: "Microsoft Learn, Set up the QDK extension", url: `${LEARN}/install-overview-qdk`, note: "The extension ID quantum.qsharp-lang-vscode, the pip commands for each extra, and Python 3.10 or later with 3.11 recommended." },
    { label: "Microsoft Learn, Development options for Q#", url: `${LEARN}/qsharp-ways-to-work`, note: "VS Code, Jupyter and Python, the Azure portal, and what VS Code for the Web does not support." },
    { label: "Microsoft Learn, Functions and operations in Q#", url: `${LEARN}/user-guide/language/typesystem/operationsandfunctions`, note: "Why functions cannot call operations, and the Adj and Ctl characteristics." },
    { label: "Microsoft Learn, Callable declarations in Q#", url: `${LEARN}/user-guide/language/programstructure/callabledeclarations`, note: "The is Adj + Ctl annotation, Adjoint and Controlled access, and compiler-generated specializations." },
    { label: "Microsoft Learn, Run quantum simulations with the QDK Python package", url: `${LEARN}/install-qdk-quantum-simulators`, note: "The sparse, stabilizer, GPU and CPU simulators, which inputs each takes, and the run calls for Q#, OpenQASM, Qiskit and QIR." },
    { label: "Microsoft Learn, Overview of quantum simulators in the QDK", url: `${LEARN}/simulators-overview-qdk`, note: "How each simulator works, the 27-qubit GPU and about 25-qubit CPU limits, and noise support." },
    { label: "Microsoft Learn, How to build noise models for quantum simulations", url: `${LEARN}/qdk-simulator-noise-models`, note: "NoiseConfig, per-gate noise, the X, Y, Z and loss parameters, the helper functions and noise applied after the source operation." },
    { label: "Microsoft Learn, How to debug and test quantum programs", url: `${LEARN}/testing-debugging`, note: "DumpMachine and its big-endian order, dump_machine from Python, Fact, CheckZero, @Test and the QIR warning." },
    { label: "Microsoft Learn, Target profiles in the QDK", url: `${LEARN}/quantum-computing-target-profiles`, note: "Base, Adaptive RI, Adaptive RIF, Adaptive and Unrestricted, which providers support which, and how to set a profile." },
    { label: "Microsoft Learn, Introduction to the resource estimator", url: `${LEARN}/intro-to-resource-estimation`, note: "What the estimator computes, its inputs and the languages it accepts." },
    { label: "Microsoft Learn, How to install and use the resource estimator", url: `${LEARN}/install-run-resource-estimator`, note: "The qdk.qre module, the GateBased, SurfaceCode and RoundBasedFactory models, and the deprecation of the extension's estimator." },
    { label: "Microsoft Learn, Quantum language support in the QDK", url: `${LEARN}/qdk-language-support-overview`, note: "Q#, OpenQASM, Qiskit, Cirq, Stim and PennyLane in the Python package and the extension." },
    { label: "Microsoft Learn, Develop and manage Q# projects", url: `${LEARN}/how-to-work-with-qsharp-projects`, note: "The qsharp.json manifest, the src folder, project_root, and dependencies pinned to a commit." },
    { label: "Microsoft Learn, What is Azure Quantum?", url: `${LEARN}/overview-azure-quantum`, note: "The four hardware providers, what needs an Azure account, and where pricing is documented." },
    { label: "Microsoft Learn, Learn quantum computing and Q# with the Katas", url: `${LEARN}/katas-qdk-learning`, note: "The Quantum Katas course in QDK Learning inside the VS Code extension." },
    { label: "qdk on PyPI", url: "https://pypi.org/project/qdk/1.35.0/", note: "Version 1.35.0, released 10 December 2026, MIT licence, Python 3.10 or later, its extras and quick-start code." },
  ],
};
