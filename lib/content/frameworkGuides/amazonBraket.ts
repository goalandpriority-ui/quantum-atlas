import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth Amazon Braket guide for /frameworks/amazon-braket. Every AWS page
// in the references was opened on 13 December 2026. Every code example and
// every number described as "our run" was produced that day with
// amazon-braket-sdk 1.128.2 (and its local simulator package 1.43.2) on
// Python 3.13, on the free local simulators only. No AWS account, managed
// simulator or quantum computer was used, so nothing here claims to have run
// on them, and no money was spent.

const DG = "https://docs.aws.amazon.com/braket/latest/developerguide";

export const amazonBraketGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "amazon-braket-sdk 1.128.2 on Python 3.13, local simulators only",
  sections: [
    {
      id: "bk-overview",
      heading: "What Braket is, and what it is not",
      paragraphs: [
        "Amazon Braket is a managed service from Amazon Web Services that gives one account access to quantum computers built by several different companies, plus simulators that run in the AWS cloud. The Amazon Braket SDK is the open-source Python library you use to describe circuits and send them to those devices. The two are easy to confuse because they share a name. The SDK is free to install and use on your own machine; the service charges for anything that runs in AWS.",
        "This shapes what Braket is good for. Most frameworks on this site are first of all languages for writing circuits, and running on hardware is an extra. Braket is the other way round. Its circuit language is deliberately plain, and most of what makes it distinctive is about running: device addresses, tasks, results kept in your own storage, per-shot pricing, spending limits, queues and hybrid jobs. If your goal is to learn quantum computing, almost everything you need is available locally for free. If your goal is to run the same experiment on quantum computers from several different companies under one bill, Braket is built for that.",
        "This guide follows a circuit from your laptop to a quantum computer: installation and account setup, building circuits and reading results, the bit order, exact and sampled result types, parameters, noise, the managed simulators, the hardware list, verbatim circuits, what things cost, how tasks and their results are stored, running many circuits at once, hybrid jobs, and using Braket from Qiskit and PennyLane. Every code example was run for this page on the local simulators, and the output quoted is the output we got. Because those simulators have no way to fix a random seed, your sampled counts will differ slightly from ours.",
      ],
    },
    {
      id: "bk-setup",
      heading: "Installing the SDK and enabling the service",
      paragraphs: [
        "The SDK installs with pip install amazon-braket-sdk. Its PyPI page lists version 1.128.2, released on 23 November 2026, under the Apache 2.0 licence, and it requires Python 3.11 or later. That requirement is stricter than many other frameworks, so check your Python version before anything else. Installing the SDK also installs the local simulators. Nothing in this step needs an AWS account.",
        "An account matters only when you want to use anything in the cloud. The guide on enabling Braket says you need a user or role with permission to perform Braket actions, which are included in the managed policy AmazonBraketFullAccess. In the Braket console, a Get Started button walks you through three steps: creating service-linked roles, enabling access to third-party quantum computers, and creating a notebook instance. The third-party step exists because the quantum computers belong to other companies. The guide says you must agree to conditions about data transfer between yourself, AWS and those companies, once per account, and that the local and on-demand simulators can be used without agreeing to it.",
        "Braket is available in five AWS Regions according to its devices page: US East (N. Virginia), US West (N. California), US West (Oregon), EU North (Stockholm) and EU West (London). Each quantum computer lives in one of them. The same page notes that the SDK can submit tasks to any device whatever Region you are working in, because it opens a session to the device's Region automatically. The console, however, shows a task only in the Region of its device, a point that matters when you look for something you have been billed for.",
      ],
    },
    {
      id: "bk-circuits",
      heading: "Circuits, diagrams and the bit order",
      paragraphs: [
        "A circuit is built by chaining gate methods on a Circuit object, with integer qubit indices: Circuit().h(0).cnot(0, 1) is a Bell circuit. The guide on constructing circuits notes that gates are appended in place, so building a circuit in a loop works as you would expect. Printing a circuit draws a text diagram with one row per qubit and a time axis at the top and bottom.",
        "You do not have to add measurements. When you ask for shots, every qubit the circuit uses is measured at the end, and the counts come back as a Counter of bit strings. In our run of the Bell circuit with 1,000 shots on the local simulator the counts were 501 for 00 and 499 for 11, and a second run gave different numbers. If you want only some qubits, the measure instruction does partial measurement: the documentation's example measures only qubit 0 of a Bell pair.",
        "Two facts about those bit strings save confusion. First, qubit 0 is the leftmost character. In our run, a circuit with X on qubit 0 and nothing on qubit 1 returned 10 every time. This is the same as PennyLane and the opposite of Qiskit, where qubit 0 is the rightmost bit. Second, only qubits that the circuit uses are measured. A circuit that touched qubits 0 and 5 returned two-character bit strings, and the result's measured_qubits field was [0, 5]. Always read measured_qubits alongside the counts when your indices are not consecutive.",
      ],
      code: [
        {
          title: "A Bell pair, the bit order and unused qubits",
          code: `from braket.circuits import Circuit
from braket.devices import LocalSimulator

device = LocalSimulator()            # same as LocalSimulator("braket_sv")
bell = Circuit().h(0).cnot(0, 1)
print(bell)
# T  : │  0  │  1  │
#       ┌───┐
# q0 : ─┤ H ├───●───
#       └───┘   │
#             ┌─┴─┐
# q1 : ───────┤ X ├─
#             └───┘
# T  : │  0  │  1  │

print(device.run(bell, shots=1000).result().measurement_counts)
# Counter({'00': 501, '11': 499})   your counts will differ

flip = Circuit().x(0).i(1)           # X on qubit 0 only
result = device.run(flip, shots=10).result()
print(result.measurement_counts, result.measured_qubits)
# Counter({'10': 10}) [0, 1]         qubit 0 is the leftmost bit

gap = Circuit().h(0).cnot(0, 5)      # qubits 1 to 4 are never used
result = device.run(gap, shots=10).result()
print(result.measured_qubits)        # [0, 5]`,
          note: "The i(1) adds an identity gate so that qubit 1 counts as used and is measured.",
        },
      ],
    },
    {
      id: "bk-local",
      heading: "The local simulators",
      paragraphs: [
        "The local simulators run inside your Python process. The guide on testing with the local simulator says that LocalSimulator(), LocalSimulator(\"default\") and LocalSimulator(backend=\"braket_sv\") all create the same noise-free state vector simulator, and that LocalSimulator(backend=\"braket_dm\") creates the density matrix simulator, which supports noise. The devices page lists a third, braket_ahs, for analog Hamiltonian simulation, the programming model of QuEra's Aquila device. In our install its name was RydbergAtomSimulator.",
        "Results are computed in your session, and the same guide says you do not need an S3 location for them. It also says the speed and maximum size depend on your own hardware. The properties the simulators report about themselves give a starting point: in our install the state vector simulator reported a qubit count of 26 and the density matrix simulator 13. A density matrix for n qubits has 4 to the power n entries where a state vector has 2 to the power n, which is consistent with the density matrix limit being half as many qubits.",
        "The local simulators have no seed. In the simulator package we installed, each simulation creates its random number generator with no seed and the run method has no argument for one. Every sampled result is different, which is why the counts on this page come with the warning that yours will differ. When you need exactly reproducible numbers, for a test or a tutorial, use exact results with shots=0, as described in the next section, or compare sampled results against a tolerance rather than exact counts.",
      ],
    },
    {
      id: "bk-results",
      heading: "Result types: exact and sampled",
      paragraphs: [
        "Counts are only one kind of result. A Braket circuit can end with result types, which ask the simulator for a specific quantity: state_vector, amplitude, probability, expectation of an observable, variance and sample. The page on submitting to simulators gives the shot rules for each managed simulator. For SV1, sample and probability need shots above zero, expectation and variance work with any number of shots, and amplitude needs exactly zero shots.",
        "Zero shots means an exact, analytical answer. In our run, a Bell circuit with four result types and shots=0 returned the state vector with two amplitudes of 0.7071, probabilities of 0.5, 0, 0 and 0.5, an expectation of Z on both qubits equal to one up to rounding, and amplitudes of 0.7071 for 00 and 11. The same circuit with shots=100 failed with the message: StateVector or Amplitude cannot be specified when shots>0. A sampled probability with 1,000 shots gave 0.484 and 0.516, which is the same distribution seen through sampling noise.",
        "The practical rule is to use shots=0 for anything you are checking or teaching, because it is exact and repeatable, and to use shots when you want to know what hardware would show you. On a quantum computer, zero shots is not an option: the state cannot be read directly, so every result there is sampled.",
      ],
      code: [
        {
          title: "Exact results with zero shots",
          code: `from braket.circuits import Circuit, Observable
from braket.devices import LocalSimulator

device = LocalSimulator()
c = Circuit().h(0).cnot(0, 1)
c.state_vector()
c.probability()
c.expectation(Observable.Z() @ Observable.Z(), target=[0, 1])
c.amplitude(["00", "11"])

exact = device.run(c, shots=0).result()
for result_type, value in zip(exact.result_types, exact.values):
    print(type(result_type.type).__name__, value)
# StateVector [0.70710678+0.j 0.        +0.j 0.        +0.j 0.70710678+0.j]
# Probability [0.5 0.  0.  0.5]
# Expectation 0.9999999999999998
# Amplitude {'00': np.complex128(0.7071067811865475+0j), '11': np.complex128(0.7071067811865475+0j)}

try:
    device.run(c, shots=100).result()
except ValueError as e:
    print(e)   # StateVector or Amplitude cannot be specified when shots>0

sampled = Circuit().h(0).cnot(0, 1).probability()
print(device.run(sampled, shots=1000).result().values[0])
# [0.484 0.    0.    0.516]   your values will differ`,
        },
      ],
    },
    {
      id: "bk-params",
      heading: "Parameters",
      paragraphs: [
        "Variational algorithms run the same circuit many times with different angles. Braket handles this with FreeParameter. You write a gate with a named parameter instead of a number, and supply values when you run it through the inputs argument. The circuit guide also shows a second way: calling the circuit with values, as in my_circuit(alpha=1.2), returns a new circuit with those values fixed and leaves the original unchanged.",
        "In our run, a circuit with RX of theta on one qubit and an expectation of Z gave exactly 1, 0.5 and -1 for theta equal to 0, π/3 and π, which is the cosine of the angle as it should be. Leaving out the inputs failed with the error: Missing input variable 'theta'. A copy fixed at π had an empty set of parameters and returned 1 in all 50 shots.",
        "Parameters matter more in the cloud than locally. A parametric circuit can be compiled once and then run with many inputs, and later sections show how program sets and batches send a whole sweep of values in one call.",
      ],
      code: [
        {
          title: "A free parameter, bound three ways",
          code: `import numpy as np
from braket.circuits import Circuit, FreeParameter, Observable
from braket.devices import LocalSimulator

device = LocalSimulator()
theta = FreeParameter("theta")
circuit = Circuit().rx(0, theta).expectation(Observable.Z(), target=0)

for value in [0, np.pi / 3, np.pi]:
    result = device.run(circuit, shots=0, inputs={"theta": value}).result()
    print(round(value, 4), round(result.values[0], 4))
# 0 1.0
# 1.0472 0.5
# 3.1416 -1.0

try:
    device.run(circuit, shots=0).result()
except NameError as e:
    print(e)   # Missing input variable 'theta'.

fixed = Circuit().rx(0, theta)(theta=np.pi)
print(fixed.parameters, device.run(fixed, shots=50).result().measurement_counts)
# set() Counter({'1': 50})`,
        },
      ],
    },
    {
      id: "bk-noise",
      heading: "Simulating noise",
      paragraphs: [
        "Real devices make errors, and the density matrix simulators let you see what errors do to a circuit before you pay for hardware. The OpenQASM noise page lists the channels Braket supports: bit flip, phase flip, a general Pauli channel, depolarising, two-qubit depolarising, two-qubit dephasing, amplitude damping, generalised amplitude damping, phase damping, and arbitrary Kraus operators on up to two qubits. In Python, the same channels are classes in braket.circuits.noises.",
        "Noise needs the right simulator, and the error message tells you so. We added depolarising noise after every gate with apply_gate_noise and sent the circuit to the default simulator. It refused with: Noise instructions are not supported by the state vector simulator (by default). You need to use the density matrix simulator: LocalSimulator(\"braket_dm\"). On the density matrix simulator, the exact probabilities of the noisy Bell circuit were 0.4378 for 00 and 11 and 0.0622 for each mismatch, so about one result in eight disagrees, compared with none without noise.",
        "For anything larger than a toy, a NoiseModel is clearer than adding channels by hand. It is a list of rules, each pairing a noise channel with a criterion such as a gate type, and model.apply(circuit) returns a new circuit with noise inserted wherever a rule matches. Our model added 10 percent depolarising noise after H and 5 percent two-qubit depolarising noise after CNOT. It gave exact mismatch probabilities of 0.0133 each, and a 1,000-shot sample gave 27 mismatched results. Keeping the noise in a model, separate from the circuit, means the same circuit can be run clean on the state vector simulator and noisy on the density matrix simulator without editing it.",
      ],
      code: [
        {
          title: "Noise by hand and with a noise model",
          code: `import numpy as np
from braket.circuits import Circuit, Gate, noises
from braket.circuits.noise_model import GateCriteria, NoiseModel
from braket.devices import LocalSimulator

bell = Circuit().h(0).cnot(0, 1)
noisy = bell.copy().apply_gate_noise(noises.Depolarizing(0.1))

try:
    LocalSimulator().run(noisy, shots=100).result()
except TypeError as e:
    print(e)
# Noise instructions are not supported by the state vector simulator (by default).
# You need to use the density matrix simulator: LocalSimulator("braket_dm").

dm = LocalSimulator("braket_dm")
print(np.round(dm.run(noisy.copy().probability(), shots=0).result().values[0], 4))
# [0.4378 0.0622 0.0622 0.4378]

model = (
    NoiseModel()
    .add_noise(noises.Depolarizing(0.1), GateCriteria(Gate.H))
    .add_noise(noises.TwoQubitDepolarizing(0.05), GateCriteria(Gate.CNot))
)
print(np.round(dm.run(model.apply(bell).probability(), shots=0).result().values[0], 4))
# [0.4867 0.0133 0.0133 0.4867]
print(dm.run(model.apply(bell), shots=1000).result().measurement_counts)
# Counter({'00': 495, '11': 478, '01': 16, '10': 11})   your counts will differ`,
        },
      ],
    },
    {
      id: "bk-managed",
      heading: "The managed simulators: SV1 and DM1",
      paragraphs: [
        "When a circuit outgrows your machine, Braket offers simulators that run in AWS. The devices page lists two, SV1 and DM1, each with an address of the form arn:aws:braket:::device/quantum-simulator/amazon/sv1, available in the US and London Regions. The page on submitting to simulators says SV1 handles up to 34 qubits and DM1 up to 17. It adds that a dense, square 34-qubit circuit can take one to two hours on SV1, that both have a maximum runtime of six hours, and that each allows 35 concurrent tasks by default.",
        "The comparison page gives simple rules for choosing. Without noise, use a local simulator below 18 qubits, choose by workload between 18 and 24, and use an on-demand simulator above 24. With noise, use a local simulator below 9 qubits, choose by workload between 9 and 12, and use DM1 above 12. It explains that on-demand simulators are built for larger circuits but add some latency to every task, which matters when you run many small ones. It also notes that SV1's run time grows linearly with the number of gates and does not depend on the number of shots.",
        "Managed simulators are billed by time, not by shot. The pricing page gives SV1 at 7.5 cents per minute, billed in one-millisecond increments with a minimum of three seconds per simulation, and a free tier of one hour of simulation a month for the first twelve months. Older tutorials may mention a third managed simulator, TN1. It is not on the devices page we read, so check the current list before planning around it.",
      ],
    },
    {
      id: "bk-devices",
      heading: "The quantum computers",
      paragraphs: [
        "The devices page we read listed eight quantum computers from five companies. AQT's IBEX-Q1 and IQM's Garnet and Emerald are gate-based machines in Stockholm. IonQ's Forte-1 and Forte-Enterprise-1 are gate-based machines in N. Virginia. Rigetti's Ankaa-3 and Cepheus-1-108Q are gate-based machines in N. California. QuEra's Aquila, in N. Virginia, is not gate-based: the devices page lists it as an analog Hamiltonian simulation device, a different programming model from circuits of gates, with its own local simulator. This list changes, so read the devices page before you plan an experiment around a particular machine.",
        "Each device is addressed by an ARN that includes its Region and name, such as arn:aws:braket:us-west-1::device/qpu/rigetti/Ankaa-3. The devices page warns that these are case sensitive, and gives the example that the AQT device appears as IBEX-Q1 in the table but Ibex-Q1 in its ARN. A device's properties describe what it can do. The example of submitting to a QPU reads its connectivity: Rigetti's Ankaa-3 lists which qubits neighbour which, while IonQ's Forte-Enterprise-1 reports that it is fully connected, so any pair of qubits can share a two-qubit gate.",
        "You normally do not need to rewrite circuits for each machine. The same example says IonQ and Rigetti devices compile circuits into their native gate sets automatically and map your qubit indices to physical qubits. Hardware is not always available. The same page says QPU tasks run within availability windows, that you can still submit at any time because tasks and results are stored, and that you should expect longer waits when a device reaches capacity.",
      ],
    },
    {
      id: "bk-verbatim",
      heading: "Verbatim circuits and the local emulator",
      paragraphs: [
        "Automatic compilation is convenient, but sometimes you need the machine to run exactly what you wrote, for example in a benchmark, an error-mitigation experiment or a study of one particular gate. The verbatim compilation page describes a verbatim box for this: a block of code that the hardware's compiler leaves untouched and does not optimise. In OpenQASM it is written as a box preceded by #pragma braket verbatim, and in Python, add_verbatim_box wraps a sub-circuit in one, as our example shows.",
        "The page sets two conditions. To preserve only part of a circuit, the gates inside the box must be the device's native gates. And IonQ currently supports verbatim compilation only for the whole circuit, so every instruction must sit inside the box, while Rigetti lets you preserve either the whole circuit or parts of it. The local simulator accepted our verbatim box with ordinary H and CNOT gates and returned normal Bell counts, so a passing local run does not tell you a verbatim circuit will be accepted by hardware.",
        "That is the gap the local emulator fills. Its documentation says it validates verbatim circuits against a device's constraints using that device's calibration data, created with device.emulator() on an AWS device or from saved device properties. It also simulates the device's noise by building a model from the calibration data, applying depolarising noise to each gate and readout error at the end, and running the result on the local density matrix simulator. Creating one from a live device needs an account, so we did not test it.",
      ],
      code: [
        {
          title: "A verbatim box, and the same Bell circuit as OpenQASM",
          code: `from braket.circuits import Circuit
from braket.devices import LocalSimulator
from braket.ir.openqasm import Program

boxed = Circuit().add_verbatim_box(Circuit().h(0).cnot(0, 1))
print(boxed.to_ir("OPENQASM").source)
# OPENQASM 3.0;
# bit[2] b;
# #pragma braket verbatim
# box{
# h $0;
# cnot $0, $1;
# }
# b[0] = measure $0;
# b[1] = measure $1;

source = """OPENQASM 3;
qubit[2] q;
bit[2] c;
h q[0];
cnot q[0], q[1];
c = measure q;
"""
print(LocalSimulator().run(Program(source=source), shots=1000).result().measurement_counts)
# Counter({'00': 502, '11': 498})   your counts will differ`,
          note: "Inside a verbatim box, qubits are written as $0 and $1, which are physical qubits on hardware. The second half shows that the simulators also accept OpenQASM 3 source directly.",
        },
      ],
    },
    {
      id: "bk-cost",
      heading: "What it costs, and how to keep it under control",
      paragraphs: [
        "Hardware on Braket is priced per task and per shot. The pricing page defines a task as a sequence of repeated shots of the same circuit, and lists a fee of 30 cents for every task on every listed quantum computer. Per-shot prices on the page we read were 8 cents for IonQ Forte, 2.35 cents for AQT IBEX-Q1, 1 cent for QuEra Aquila, 0.16 cents for IQM Emerald, 0.145 cents for IQM Garnet and 0.0425 cents for Rigetti Cepheus. The page also lists hourly reservation prices, from 2,500 to 7,000 dollars an hour, for dedicated access.",
        "The spread is large, and it is worth computing before you submit anything. One task of 1,000 shots costs 80.30 dollars on IonQ Forte and about 73 cents on Rigetti Cepheus, a difference of more than a hundred times. The pricing page's own example of IonQ's error mitigation is a single task of 2,500 shots at 200.30 dollars, and it notes that such jobs with fewer than 2,500 shots fail without charge. Prices change, so treat our numbers as an example and read the current page.",
        "The SDK includes a cost tracker. The cost tracking page shows a Tracker used as a context manager around tasks, reporting shots, durations and the maximum cost in dollars through quantum_tasks_statistics, simulator_tasks_cost and qpu_tasks_cost, and an example that stops submitting once the estimated QPU cost passes one dollar. The page is careful to say these are estimates that do not include credits or discounts and may differ from your bill. In our run, the tracker recorded nothing for local simulator tasks: its statistics were empty and the cost was zero, which is correct, since local runs are free.",
        "For a hard limit, the same page describes spending limits, optional per-device caps for quantum computers. If a task's estimated cost exceeds what is left, Braket rejects it immediately. A limit of zero dollars blocks all tasks on that device. Limits cover on-demand and hybrid-job QPU tasks only, not simulators, notebooks or the classical part of hybrid jobs. The page's other advice is to verify circuits on a simulator first, to restrict access with IAM rather than sharing an admin account, to set billing alarms with AWS Budgets, and to check every Region when looking for billed tasks.",
      ],
      code: [
        {
          title: "Pricing one 1,000-shot task on each device",
          code: `# Cost of one task, from the per-task and per-shot prices on the
# Amazon Braket pricing page as read on 13 December 2026, in US dollars.
PER_TASK = 0.30
PER_SHOT = {"IonQ Forte": 0.08, "AQT IBEX-Q1": 0.0235, "QuEra Aquila": 0.01,
            "IQM Emerald": 0.0016, "IQM Garnet": 0.00145, "Rigetti Cepheus": 0.000425}

for device, price in PER_SHOT.items():
    print(f"{device:16} 1,000 shots: \${PER_TASK + 1000 * price:8.3f}")
# IonQ Forte       1,000 shots: $  80.300
# AQT IBEX-Q1      1,000 shots: $  23.800
# QuEra Aquila     1,000 shots: $  10.300
# IQM Emerald      1,000 shots: $   1.900
# IQM Garnet       1,000 shots: $   1.750
# Rigetti Cepheus  1,000 shots: $   0.725`,
          note: "This is arithmetic, not a quote. Prices change; read the current pricing page before submitting.",
        },
      ],
    },
    {
      id: "bk-tasks",
      heading: "Tasks, results and S3",
      paragraphs: [
        "In the cloud, running a circuit creates a quantum task, and its results are written to Amazon S3, AWS's storage service. The QPU example shows device.run with an s3_location argument for when you want results somewhere other than the default bucket, and the default number of shots there is 1,000, so pass shots explicitly when cost matters. The same example lists two polling settings: a timeout of five days by default and a one-second interval.",
        "Because tasks live in AWS rather than in your Python session, you can lose the session without losing the task. The page on tracking tasks explains that if your kernel dies or you close your computer, you can rebuild the task object from its ARN with AwsQuantumTask(arn=...) and call result() to fetch the stored output. task.state() reports the status; the examples on that page show QUEUED, RUNNING, COMPLETED and CANCELLING, and task.cancel() requests cancellation. The task metadata includes the S3 bucket and folder where the result was written.",
        "Two habits follow. Save every task ARN as soon as you submit, for example by writing it to a file, because it is how you get your results back. And look at the S3 location named in a task's metadata now and then, since that is where the raw results of your experiments are kept.",
      ],
    },
    {
      id: "bk-batch",
      heading: "Running many circuits: program sets and batches",
      paragraphs: [
        "Many algorithms need dozens or hundreds of circuits, and with a 30-cent fee per task, submitting them one by one adds up. The page on running multiple programs calls program sets the preferred way: up to 100 programs, or one parametric circuit with up to 100 parameter sets, packaged into a single task, so you pay one task fee plus the shots across all of them. It says they are supported on all gate-based quantum computers on Braket and on the local simulator.",
        "One detail is easy to miss, and our run showed it. The shots you pass are the total for the whole set, divided evenly between the programs, not the number for each program. Running a set of three circuits with shots=300 gave 100 shots to each circuit. Asking for 200 shots failed with the error: Total shots must be divisible by number of executables. If you think of shots as per circuit, as with every other run call, you will get a third of the shots you expected and pay for what you asked. The SDK's own docstring also says circuits in a program set cannot have result types.",
        "For devices that do not support program sets, the same page describes run_batch, which submits several ordinary tasks in parallel and is available on every Braket device. It is especially useful on SV1 and DM1, which can process tasks in parallel. Each task in a batch is a separate task with its own fee, and the page warns that failed or timed-out tasks are retried three times by default and that a batch of long 34-qubit SV1 tasks can be expensive.",
      ],
      code: [
        {
          title: "Three programs in one task, and the shot rule",
          code: `from braket.circuits import Circuit
from braket.devices import LocalSimulator
from braket.program_sets import ProgramSet

device = LocalSimulator()
programs = ProgramSet([Circuit().h(0).cnot(0, 1), Circuit().x(0).x(1), Circuit().h(0)])

result = device.run(programs, shots=300).result()
for i in range(3):
    print(i, result[i][0].counts)
# 0 Counter({'00': 52, '11': 48})   100 shots each, not 300
# 1 Counter({'11': 100})
# 2 Counter({'1': 51, '0': 49})

try:
    device.run(programs, shots=200).result()
except ValueError as e:
    print(e)   # Total shots must be divisible by number of executables.`,
        },
      ],
    },
    {
      id: "bk-hybrid",
      heading: "Hybrid jobs",
      paragraphs: [
        "Variational algorithms alternate between a quantum step and a classical update, often hundreds of times. Run from a laptop, each quantum step joins the device's queue separately, and the algorithm can stall for hours between iterations. Hybrid jobs move the whole loop into AWS. The documentation describes a hybrid_job decorator: you put it on an ordinary Python function, and calling the function starts that code on an Amazon EC2 instance and returns a job handle, whose result() you read when it finishes.",
        "The main benefit is the queue. The same page says tasks created in a hybrid job have priority over individual tasks, that each quantum computer has a separate queue for hybrid jobs in which only one job runs at a time, and that to get this priority the device ARN in the function must match the one in the decorator. Metrics can be logged during the run with log_metric, and the cost tracker works inside a job.",
        "Jobs have overhead. The page notes at least a minute of start-up time while the container is created, so for a single circuit or a single batch, plain tasks are faster. It also says only Python 3.12 is supported by default, and that adding local=True runs the job in a container on your own computer, which is useful for debugging but has no priority queueing. The pricing page explains that a job is billed for its classical instance, ml.m5.xlarge by default, plus whatever quantum tasks it runs. We did not run a hybrid job.",
      ],
    },
    {
      id: "bk-gradients",
      heading: "A trap with gradients",
      paragraphs: [
        "SV1 can compute gradients itself. The simulator page lists an adjoint gradient result type for SV1, which needs zero shots. The SDK's own docstring describes it as the gradient of the expectation value of an observable with respect to the circuit's free parameters. For a variational algorithm with many parameters, that can replace many separate runs.",
        "The local simulator does not support it, and it does not say so clearly. Its list of supported result types in our install contained sample, expectation, variance, probability, state vector, density matrix and amplitude, with no gradient. When we added an adjoint gradient to a one-qubit RX circuit and ran it locally, the parser printed two lines of warnings about extraneous input, and the run then returned a single number, 0.8776, labelled as an ordinary expectation. That is the cosine of 0.5, the expectation of Z, with no gradient at all. No exception was raised.",
        "If you develop gradient code locally and then switch to SV1, or the other way round, check the result types of what came back, not just that a value came back. A quick sanity check is to compare a gradient against a finite difference of two expectation values at nearby parameters.",
      ],
      code: [
        {
          title: "What the local simulator does with a gradient request",
          code: `from braket.circuits import Circuit, FreeParameter, Observable
from braket.devices import LocalSimulator
from braket.tracking import Tracker

theta = FreeParameter("theta")
circuit = Circuit().rx(0, theta)
circuit.adjoint_gradient(observable=Observable.Z(), target=[0], parameters=[theta])

result = LocalSimulator().run(circuit, shots=0, inputs={"theta": 0.5}).result()
# line 1:14 extraneous input 'adjoint_gradient' expecting {...}
# line 1:42 extraneous input '(' expecting {...}
print(result.result_types[0].type)
# observable=['z'] targets=[0] type=<Type.expectation: 'expectation'>
print(result.values)   # [0.8775825618903726]   cos(0.5), no gradient

with Tracker() as tracker:
    LocalSimulator().run(Circuit().h(0), shots=100).result()
print(tracker.quantum_tasks_statistics(), tracker.simulator_tasks_cost())
# {} 0   local runs are free and not tracked`,
          note: "The warning lines are shortened here; in our run they listed the result types the parser expected.",
        },
      ],
    },
    {
      id: "bk-plugins",
      heading: "Using Braket from Qiskit and PennyLane",
      paragraphs: [
        "You do not have to write circuits with the Braket SDK to run them on Braket. The Qiskit provider for Braket, a separate package, offers a BraketLocalBackend for the local simulator and a BraketProvider whose get_backend(\"SV1\") returns a managed device; its quickstart says to pass a device's name to get_backend for quantum computers. PennyLane has a Braket plugin that exposes Braket devices as PennyLane devices, which our PennyLane guide covers.",
        "Each route keeps its own conventions. Qiskit counts qubit 0 as the rightmost bit and Braket counts it as the leftmost, so check which convention a result is in when you compare outputs across the two. And the cost rules do not change: a circuit sent through a plugin is still a Braket task with a task fee and shot fees, so estimate the cost and test locally before you point any plugin at a quantum computer.",
      ],
    },
    {
      id: "bk-checklist",
      heading: "A checklist before you spend money",
      paragraphs: [
        "Run it locally first. Every example on this page runs for free on the local simulators. Use shots=0 to check that a circuit computes what you meant, then shots to see sampling noise, then the density matrix simulator with a noise model to see roughly what hardware errors do.",
        "Price the task. Multiply the shots by the device's per-shot price and add the task fee. Remember that shots default to 1,000 on a cloud device, and that a program set's shots are a total divided between its programs.",
        "Set a limit. Create a spending limit on the device, or wrap your loop in a Tracker that stops at a budget, before you submit anything that repeats.",
        "Check the device. Read the devices page for the current list, copy the ARN exactly, since it is case sensitive, and read the device's connectivity and native gates if you use verbatim boxes.",
        "Keep the ARN. Save the ARN of every task as you submit it, so a lost session does not mean lost results, and look in the device's Region when you check the console.",
        "Read the bit order. Qubit 0 is on the left in Braket's bit strings, only used qubits are measured, and measured_qubits tells you which qubit each character is.",
      ],
    },
  ],
  refs: [
    { label: "Amazon Braket Developer Guide, Testing a quantum task with the local simulator", url: `${DG}/braket-send-to-local-simulator.html`, note: "LocalSimulator, the braket_sv and braket_dm backends, partial measurement, and no S3 location needed." },
    { label: "Amazon Braket Developer Guide, Submitting quantum tasks to simulators", url: `${DG}/braket-submit-tasks-simulators.html`, note: "SV1 and DM1: qubit limits, runtime, concurrency, and which result types need which shots." },
    { label: "Amazon Braket Developer Guide, Compare Amazon Braket simulators", url: `${DG}/choose-a-simulator.html`, note: "When to use local or on-demand simulators, by qubit count, with and without noise." },
    { label: "Amazon Braket Developer Guide, Supported regions and devices", url: `${DG}/braket-devices.html`, note: "The quantum computers and simulators, their Regions, and case-sensitive device ARNs." },
    { label: "Amazon Braket Developer Guide, Enable Amazon Braket", url: `${DG}/braket-enable-overview.html`, note: "IAM permissions, the console setup steps and the one-time agreement for third-party devices." },
    { label: "Amazon Braket Developer Guide, Constructing circuits in the SDK", url: `${DG}/braket-constructing-circuit.html`, note: "Building circuits, partial measurement and free parameters." },
    { label: "Amazon Braket Developer Guide, Simulate noise with OpenQASM 3.0", url: `${DG}/braket-openqasm-noise-simulation.html`, note: "The noise channels Braket supports and the rules for Kraus operators." },
    { label: "Amazon Braket Developer Guide, Verbatim compilation with OpenQASM 3.0", url: `${DG}/braket-openqasm-verbatim-compilation.html`, note: "Verbatim boxes, native gates, and what IonQ and Rigetti support." },
    { label: "Amazon Braket Developer Guide, Local quantum device emulator", url: `${DG}/braket-local-emulator.html`, note: "Validating verbatim circuits and simulating device noise from calibration data." },
    { label: "Amazon Braket Developer Guide, Example: submitting a quantum task to a QPU", url: `${DG}/braket-submit-to-qpu.html`, note: "Device connectivity, automatic compilation, s3_location, defaults and availability windows." },
    { label: "Amazon Braket Developer Guide, Tracking quantum tasks from the SDK", url: `${DG}/braket-monitor-tasks-sdk.html`, note: "Task states, recovering a task from its ARN, cancelling, and where results are stored." },
    { label: "Amazon Braket Developer Guide, Running multiple programs", url: `${DG}/braket-batching-tasks.html`, note: "Program sets, their limits and billing, and run_batch." },
    { label: "Amazon Braket Developer Guide, Running your local code as a hybrid job", url: `${DG}/braket-hybrid-job-decorator.html`, note: "The hybrid_job decorator, priority queueing, local mode and start-up time." },
    { label: "Amazon Braket Developer Guide, Cost tracking and saving", url: `${DG}/braket-pricing.html`, note: "The Tracker, spending limits and cost-saving advice." },
    { label: "Amazon Braket pricing", url: "https://aws.amazon.com/braket/pricing/", note: "Per-task and per-shot prices, simulator and hybrid job pricing, the free tier and worked examples." },
    { label: "Qiskit-Braket provider quickstart", url: "https://qiskit-braket-provider.readthedocs.io/en/stable/quickstart_guide.html", note: "BraketLocalBackend, BraketProvider and get_backend." },
    { label: "amazon-braket-sdk on PyPI", url: "https://pypi.org/project/amazon-braket-sdk", note: "Version 1.128.2, released 23 November 2026, Apache 2.0, Python 3.11 or later." },
  ],
};
