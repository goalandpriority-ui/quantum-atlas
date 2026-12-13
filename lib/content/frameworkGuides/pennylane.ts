import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth PennyLane guide for /frameworks/pennylane. Every documentation page
// in the references was opened on 13 December 2026. Every code example and
// every number described as "our run" was produced that day with pennylane
// 0.45.1 and pennylane_lightning 0.45.0 on Python 3.13, on a machine with four
// CPU cores. JAX, PyTorch and Catalyst were not installed, so nothing here
// claims to have run them.

const DOC = "https://docs.pennylane.ai/en/stable";

export const pennylaneGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "pennylane 0.45.1 and pennylane_lightning 0.45.0 on Python 3.13",
  sections: [
    {
      id: "pl-overview",
      heading: "What PennyLane asks you to think about",
      paragraphs: [
        "PennyLane, from Xanadu, starts from one idea: a quantum circuit together with its measurement is a function that returns numbers, and a function that returns numbers can be differentiated. Everything else in the library follows from that. You write the circuit as an ordinary Python function, bind it to a device, and get back an object you can call, differentiate and drop into a training loop. If you come from Qiskit or Cirq, where the circuit is a data structure you build and then send somewhere, this takes a day or two to feel natural. After that it is the main reason people choose PennyLane.",
        "This guide follows a PennyLane program from the first circuit to hardware: quantum functions, devices and QNodes, what each measurement returns and in which bit order, how shots and seeds work in the current version, how gradients are computed and which method to pick, which combinations fail, interfaces and optimisers, the simulators and how fast they are, templates and broadcasting, mid-circuit measurements, noise, compilation, just-in-time compilation with Catalyst, plugins for other hardware, and a checklist for trusting a result. Every example was run for this page, and the output quoted is the output we got.",
        "Installation is one line. The PyPI page gives python -m pip install pennylane and states that PennyLane requires Python 3.11 and above. The latest stable release when we checked was 0.45.1, released on 26 June 2026, under the Apache-2.0 licence. The same page describes PennyLane as a cross-platform Python library for quantum computing, quantum machine learning and quantum chemistry. Installing pennylane also pulled in pennylane_lightning 0.45.0 in our environment, which is why lightning.qubit was available without a separate step.",
        "One naming change will confuse you if you read older tutorials. For years every example began with import pennylane as qml. In March 2026 the PennyLane team announced a new convention, import pennylane as qp, to emphasise that the library is for general quantum programming and not only quantum machine learning. The announcement is explicit that existing code does not need to change and that import pennylane as qml will keep working. The current documentation writes qp everywhere, so this guide does the same. The two names refer to the same module; only the alias in your import line differs.",
      ],
    },
    {
      id: "pl-qnode",
      heading: "Quantum functions, devices and QNodes",
      paragraphs: [
        "The circuits chapter of the documentation sets out three rules for a quantum function. It consists of quantum operators or sequences of operators called templates. It may contain classical flow control such as for loops and if statements. And it must always return either a single measurement value or a tuple of them. The last rule is the one beginners break. A print statement inside the function runs while PennyLane records the circuit, not when the device produces a result, so it will not show you the output. Return a measurement instead.",
        "A device is created with qp.device, for example qp.device(\"default.qubit\", wires=2). The chapter says further options are passed as keyword arguments and differ from device to device. Wires can be given as a number, or as a list of labels of any hashable type, so qp.device(\"default.qubit\", wires=[\"aux\", \"q1\", \"q2\"]) is valid and lets you name qubits by their role. For default.qubit the wires argument is optional: its API page says the default of None means any wires can be used. That matters more than it looks, because some features add wires behind your back, as the section on mid-circuit measurements shows.",
        "A QNode binds a quantum function to a device. The documentation calls the qnode decorator the recommended way to create one, and the explicit qp.QNode(func, device) form does the same thing. The QNode API page lists the arguments that change behaviour: interface, which controls the types the QNode accepts and returns and defaults to automatic detection; diff_method, which defaults to best; grad_on_execution; cache; max_diff, which defaults to 1 and limits the order of derivatives; mcm_method and postselect_mode, which the device chooses when you leave them unset; and shots. Calling the QNode builds a record of the operations, called a tape, and executes it on the device.",
        "To see what you built, qp.draw prints a text diagram for given parameter values, and qp.draw_mpl draws it with Matplotlib. The diagram in the example below is exactly what our run printed. It shows each wire as a line, gates with their parameters rounded to two decimals, and the measurement at the right-hand end. The draw functions take the same arguments as the QNode because they need concrete values to show the parameters.",
      ],
      code: [
        {
          title: "A QNode, its drawing and its gradient",
          code: `import pennylane as qp
from pennylane import numpy as pnp

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def circuit(x, y):
    qp.RX(x, wires=0)
    qp.RY(y, wires=1)
    qp.CNOT(wires=[0, 1])
    return qp.expval(qp.PauliZ(1))

x = pnp.array(0.5, requires_grad=True)
y = pnp.array(0.2, requires_grad=True)

print(circuit(x, y))          # 0.8600893382050471
print(qp.grad(circuit)(x, y)) # (tensor(-0.46986895, requires_grad=True), tensor(-0.17434874, requires_grad=True))
print(qp.draw(circuit)(x, y))
# 0: ──RX(0.50)─╭●─┤
# 1: ──RY(0.20)─╰X─┤  <Z>`,
          note: "The exact value is cos(0.5) times cos(0.2), about 0.8601, and the two partial derivatives are −sin(0.5)cos(0.2) and −cos(0.5)sin(0.2). The numbers printed match both to the digits shown.",
        },
      ],
    },
    {
      id: "pl-measure",
      heading: "Measurements, what they return and in which order",
      paragraphs: [
        "The measurements chapter lists what a QNode can return. expval and var give the expectation value and variance of an observable. probs gives the probability of each computational basis state. sample returns raw samples and counts returns how often each outcome occurred. state returns the state vector and density_matrix the reduced density matrix of chosen wires. vn_entropy, mutual_info and purity compute those quantities before measurement, and classical_shadow and shadow_expval implement the classical shadows protocol.",
        "Not all of these can be differentiated. The chapter states that every measurement function supports analytic differentiation except sample, counts and classical_shadow, because they return stochastic results. This is easy to forget when a training loop that worked with expval is switched to counts for a more hardware-like output. The gradient section below explains what happens when you try anyway, and the answer is worse than an error.",
        "Bit order is the second thing to settle. The chapter says probs uses lexicographical ordering, and its example with wires 0 and 1 puts the state with both qubits in zero first and the state with wire 1 in one second. In other words the first wire you list is the leftmost, most significant bit. We checked this directly: flipping only wire 0 with PauliX and returning probs on wires 0 and 1 gave [0, 0, 1, 0], so the single one sits at index 2, the binary string 10. This is the opposite of Qiskit, where qubit 0 is the rightmost bit, and it is the most common cause of results that look scrambled when a circuit is moved between the two.",
        "counts returns a dictionary keyed by bit strings in the same order. With a fixed seed of 42 and 1,000 shots, a Bell circuit gave 503 results of 00 and 497 of 11 in our run, and never 01 or 10. Counts of a mid-circuit measurement value are keyed differently: when we counted a measured value directly, the keys were the numbers 0.0 and 1.0 rather than strings. If you merge results from several kinds of measurement, normalise the keys first.",
      ],
      code: [
        {
          title: "Bit order and counts",
          code: `import pennylane as qp

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def flip_first():
    qp.PauliX(0)
    return qp.probs(wires=[0, 1])

print(flip_first())   # [0. 0. 1. 0.]  -> index 2 is "10": wire 0 is the leftmost bit

@qp.set_shots(shots=1000)
@qp.qnode(qp.device("default.qubit", wires=2, seed=42))
def bell():
    qp.Hadamard(0)
    qp.CNOT([0, 1])
    return qp.counts()

print(bell())         # {np.str_('00'): np.int64(503), np.str_('11'): np.int64(497)}`,
        },
      ],
    },
    {
      id: "pl-shots",
      heading: "Shots, seeds and shot vectors",
      paragraphs: [
        "PennyLane computes exact results unless you ask for samples. On default.qubit, the measurements chapter explains, shots=None returns the exact result and a positive integer makes the device simulate that many shots. Exact simulation is the right default for developing and training, because gradients are clean. Finite shots are what hardware gives you, so you need them when you want to see how a result behaves with sampling noise.",
        "How you set shots changed recently, and older code will warn you. The current documentation configures shots per QNode with the set_shots transform, either as a decorator, @qp.set_shots(shots=1000), or by wrapping an existing QNode, qp.set_shots(circuit, shots=1000). The QNode also accepts a shots keyword, which we used successfully. Passing shots to the device still works in 0.45.1, but our run printed a deprecation warning that reads: setting shots on device is deprecated, please use the set_shots transform on the respective QNode instead. New code should follow that advice.",
        "Sampling on default.qubit is controlled by the seed argument of the device. Its API page says seed follows the convention of NumPy's default_rng, that the default seed=\"global\" draws a seed from NumPy's global generator, and that seed=None uses fresh entropy from the operating system. We created two devices with seed=5 and ran the same 100-shot circuit on each; both returned 49 zeros and 51 ones. A third device with seed=None returned 57 and 43. Set the seed explicitly whenever a sampled number will be quoted, compared or tested.",
        "A shot vector runs the same circuit with several shot counts in one call. Passing shots=[10, 100, 1000] to set_shots returned a tuple of three results in our run: 1.0, 0.88 and 0.872, against an exact value of 0.8601. The sequence shows sampling noise shrinking as shots grow, which is what you would expect, and it is a cheap way to decide how many shots an experiment really needs before you spend hardware time on it.",
      ],
      code: [
        {
          title: "Finite shots, a seed and a shot vector",
          code: `import pennylane as qp
from pennylane import numpy as pnp

def f(x, y):
    qp.RX(x, wires=0)
    qp.RY(y, wires=1)
    qp.CNOT(wires=[0, 1])
    return qp.expval(qp.PauliZ(1))

x = pnp.array(0.5, requires_grad=True)
y = pnp.array(0.2, requires_grad=True)
dev = qp.device("default.qubit", wires=2, seed=7)

q = qp.set_shots(qp.QNode(f, dev, diff_method="parameter-shift"), shots=1000)
print(q(x, y))           # 0.876   (exact value 0.8601)
print(qp.grad(q)(x, y))  # (array(-0.481), array(-0.126))

qv = qp.set_shots(qp.QNode(f, qp.device("default.qubit", wires=2, seed=7)), shots=[10, 100, 1000])
print(qv(x, y))          # (array(1.), array(0.88), array(0.872))`,
          note: "The gradient estimated from 1,000 shots is close to, but not equal to, the exact values −0.4699 and −0.1743. Each shifted circuit is itself sampled, so the gradient carries sampling noise too.",
        },
      ],
    },
    {
      id: "pl-grad",
      heading: "Gradients: the core idea",
      paragraphs: [
        "qp.grad takes a QNode and returns a function that computes its gradient with respect to the trainable arguments. With the default NumPy interface, PennyLane decides what is trainable from PennyLane's own wrapped NumPy: an array created with pennylane.numpy and requires_grad=True is a parameter, and one created with requires_grad=False is treated as fixed data. That is why the examples import numpy from pennylane and not plain NumPy. Use plain NumPy for the values that should not be trained, such as input features, and wrapped arrays for weights.",
        "For a QNode with several outputs, such as probs, qp.jacobian returns the matrix of derivatives of each output with respect to each parameter. For an RX rotation of angle 0.4 followed by probs on that wire, our run returned the pair −0.1947 and 0.1947. The two derivatives sum to zero, as they must, because the two probabilities always add up to one.",
        "The gradient transforms module describes the methods available as transforms: param_shift, finite_diff, spsa_grad, hadamard_grad, stoch_pulse_grad for pulse programs, and param_shift_hessian for second derivatives. It also says that while these transforms can be applied directly to a QNode, the recommended route is to choose a method with the diff_method argument and let your machine learning framework call it. That is how almost all real code uses them, and it is what the next section is about.",
        "The module also explains max_diff, which defaults to 1 and must be raised for higher-order derivatives. If you differentiate a gradient, for example to build a Hessian or to use an optimiser that needs curvature, set max_diff=2 on the QNode or the inner derivative will not be available.",
      ],
    },
    {
      id: "pl-diffmethods",
      heading: "Choosing a differentiation method",
      paragraphs: [
        "The gradients chapter lists the values of diff_method. best is the default; PennyLane picks a method from the device and interface, generally preferring a gradient the device provides, then backpropagation, then the parameter-shift rule, then finite differences. backprop uses ordinary backpropagation through the simulator's arithmetic. adjoint uses a form of backpropagation that exploits the reversible nature of quantum computation. parameter-shift uses the analytic shift rule for every supported operation. finite-diff uses numerical differences. hadamard uses Hadamard tests on the gate generators. spsa estimates the gradient from random perturbations. device asks the device for the gradient and is only allowed on devices that compute their own.",
        "We asked PennyLane which method best resolves to for the two-qubit example on default.qubit, using qp.workflow.get_best_diff_method, and the answer was backprop. That is the right choice for small exact simulations: one forward pass and one backward pass give the whole gradient, however many parameters there are. Its limitation is memory, because backpropagation keeps intermediate states, and it needs analytic results, so it cannot be used with finite shots.",
        "The parameter-shift rule is the method that works on hardware. The gradients module does not state the number of circuits per parameter in words, but its example shows a tape with three trainable parameters producing six gradient tapes, which is two per parameter. We counted executions with qp.Tracker for our two-parameter example with diff_method=\"parameter-shift\": five circuits ran, one forward pass plus two shifted circuits for each of the two parameters. The cost therefore grows in step with the number of parameters, which is fine for a handful and painful for hundreds.",
        "The other methods each have a niche. adjoint gives exact gradients with far less memory than backprop on simulators, and lightning.qubit implements it in C++. finite-diff works with anything but introduces approximation error; in our run its gradient agreed with the exact one to about seven decimal places. hadamard needs one spare wire for its auxiliary qubit. On a device declared with exactly two wires our run stopped with the error that the device has no free wire for the auxiliary wire, and with three wires it returned the exact gradient. The same run also printed a deprecation notice saying that leaving aux_wire as None will stop assigning an auxiliary wire automatically in version 0.46, so pass it explicitly if you use this method.",
      ],
      code: [
        {
          title: "Five methods, one answer, and the cost of parameter-shift",
          code: `import pennylane as qp
from pennylane import numpy as pnp

def f(x, y):
    qp.RX(x, wires=0)
    qp.RY(y, wires=1)
    qp.CNOT(wires=[0, 1])
    return qp.expval(qp.PauliZ(1))

x = pnp.array(0.5, requires_grad=True)
y = pnp.array(0.2, requires_grad=True)
dev2 = qp.device("default.qubit", wires=2)
dev3 = qp.device("default.qubit", wires=3)   # hadamard needs a spare wire

for method, dev in [("backprop", dev2), ("parameter-shift", dev2),
                    ("adjoint", dev2), ("finite-diff", dev2), ("hadamard", dev3)]:
    q = qp.QNode(f, dev, diff_method=method)
    print(method, qp.grad(q)(x, y))
# every method gives about (-0.46986895, -0.17434874);
# finite-diff gives (-0.46986898, -0.17434878)

print(qp.workflow.get_best_diff_method(qp.QNode(f, dev2))(x, y))   # backprop

q = qp.QNode(f, dev2, diff_method="parameter-shift")
with qp.Tracker(dev2) as tracker:
    qp.grad(q)(x, y)
print(tracker.totals["executions"])   # 5`,
        },
      ],
    },
    {
      id: "pl-unsupported",
      heading: "Combinations that fail, and one that fails silently",
      paragraphs: [
        "The documentation has a page devoted to unsupported gradient configurations, and it is worth reading before you build anything large. Backpropagation needs analytic results, so it cannot be combined with finite shots. Adjoint differentiation on default.qubit cannot be used with finite shots either. Both produced an error in our run, a QuantumFunctionError saying that the device does not support backprop, or adjoint, with the requested circuit. The fix is either to remove the shots while training or to switch to parameter-shift, which works with samples.",
        "The page also notes that diff_method=\"device\" is not available on default.qubit, because that device does not provide its own Jacobian method. And it explains a restriction on lightning.qubit: its adjoint method supports only expectation values, while default.qubit can differentiate other measurements as long as they are in the Z basis. We confirmed both halves. With adjoint on default.qubit, the Jacobian of probs after an RX rotation came back correctly. With adjoint on lightning.qubit, the same circuit raised an error.",
        "The dangerous case is sampling. The unsupported-gradients page says that because sampling is not differentiable, gradients through qp.sample are not valid, and that this will not raise an error but the results will be incorrect. No error, wrong number. If a loss function is built from samples or counts, compute the quantity you want from expval or probs instead, or estimate the gradient with a method that is defined for samples, rather than trusting what the autodiff machinery returns.",
        "There is one more trap for the default NumPy interface. Autograd, which powers it, cannot differentiate complex numbers, so taking the gradient of a returned state vector fails. The unsupported-gradients page suggests reducing the state to a real number first, or using another interface. In practice, train on expectation values and keep the state for inspection.",
      ],
    },
    {
      id: "pl-interfaces",
      heading: "Interfaces and optimisers",
      paragraphs: [
        "An interface is the numerical library that your QNode speaks. The gradients chapter states that three libraries are currently supported: NumPy, through autograd, PyTorch and JAX. TensorFlow still appears in the documentation, but the same chapter says that as of version 0.44 TensorFlow support is no longer maintained. If you start a new project today, pick one of the three supported options. The interface argument of the QNode chooses one explicitly; if you leave it out, PennyLane works out the interface from the arguments you pass.",
        "Each interface brings its own optimisers. The chapter lists PennyLane's built-in optimisers for the NumPy interface: gradient descent, momentum, Nesterov momentum, Adagrad, Adam, RMSProp, adaptive, SPSA and several quantum-aware ones, including the quantum natural gradient optimiser, Rotosolve, Rotoselect, a Riemannian gradient optimiser, a shot-adaptive optimiser and QNSPSA. With PyTorch you use the optimisers in torch.optim, and with JAX the chapter points to the Optax and JAXopt packages, plus two QNG optimisers built into PennyLane for compiled code.",
        "The training loop in the example minimises the expectation value of our two-parameter circuit with plain gradient descent and a step size of 0.4. After one step the cost was 0.744616, after ten it was −0.986107, and from thirty steps on it was −1.0, the lowest value an expectation of Z can take. The final parameters were π and essentially zero, which makes sense: RX(π) flips wire 0 and the CNOT then flips wire 1. Adam with a step size of 0.1 reached −0.98844 in sixty steps on the same problem, a reminder that the fastest optimiser depends on the landscape and the step size, not on its name.",
        "We did not install PyTorch or JAX for this page, so nothing here shows code using them. The interfaces chapter has worked examples for each, and the structure is the same: the QNode becomes a function on that library's tensors, and the library's own optimiser updates the weights.",
      ],
      code: [
        {
          title: "Training two parameters with gradient descent",
          code: `import pennylane as qp
from pennylane import numpy as pnp

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def circuit(x, y):
    qp.RX(x, wires=0)
    qp.RY(y, wires=1)
    qp.CNOT(wires=[0, 1])
    return qp.expval(qp.PauliZ(1))

cost = lambda p: circuit(p[0], p[1])
params = pnp.array([0.5, 0.2], requires_grad=True)
opt = qp.GradientDescentOptimizer(stepsize=0.4)

for i in range(60):
    params = opt.step(cost, params)
    if i in (0, 9, 29, 59):
        print(i + 1, round(float(cost(params)), 6))
# 1 0.744616
# 10 -0.986107
# 30 -1.0
# 60 -1.0
print(params)   # [3.14159265e+00 6.80933850e-13]`,
        },
      ],
    },
    {
      id: "pl-devices",
      heading: "The simulators and how fast they are",
      paragraphs: [
        "The circuits chapter names the basic built-in devices: default.qubit, default.mixed, lightning.qubit, default.gaussian, default.clifford and default.tensor, with more available as plugins. default.qubit is described on its API page as a device written in Python and capable of backpropagation derivatives, and it also supports adjoint differentiation. It can run batches of circuits in parallel processes through its max_workers argument, though the page warns that the multiprocessing back end may fail on some platforms and that threads per process times processes should not exceed the number of cores.",
        "lightning.qubit is described as a device that interfaces with C++ for fast linear algebra, and its strength is adjoint differentiation. The Lightning documentation lists the whole family: lightning.qubit for a fast state-vector simulator in C++, lightning.kokkos for a Kokkos-based simulator that can target OpenMP, CUDA or HIP and run distributed with MPI, lightning.amdgpu for AMD GPUs, lightning.gpu built on NVIDIA's cuQuantum SDK with a distributed MPI mode, and lightning.tensor, a tensor network simulator using cuQuantum that supports matrix product state and exact tensor network methods. The GPU versions are separate packages and need suitable hardware; we tested only lightning.qubit.",
        "To give a feel for the differences, we timed one gradient of a twelve-qubit circuit with three layers of the StronglyEntanglingLayers template, 108 trainable parameters, after one warm-up call. On our four-core machine, lightning.qubit with adjoint took 0.013 seconds, default.qubit with backprop 0.061 seconds, default.qubit with adjoint 0.081 seconds, and default.qubit with parameter-shift 1.212 seconds. All four gave the same cost, and the lightning gradient matched the backprop gradient to the tolerance of numpy.allclose. The ratio between parameter-shift and the others is the point: with 108 parameters the shift rule needs 216 extra circuits for one gradient. Timings on your machine will differ; the ordering is what to expect.",
        "There is a contradiction in the lightning.qubit API page worth knowing about. It documents a shots argument for sampling, while a note on the same page says the device does not currently support finite shots. We tested it with set_shots and 1,000 shots, and it returned a sampled expectation value of 0.862 without complaint, so in version 0.45 sampling works. It also offers an optional Markov chain Monte Carlo sampler through its mcmc argument, which we did not test.",
      ],
      code: [
        {
          title: "Timing one gradient on twelve qubits",
          code: `import time
import numpy as np
import pennylane as qp
from pennylane import numpy as pnp

n, layers = 12, 3
shape = qp.StronglyEntanglingLayers.shape(n_layers=layers, n_wires=n)
print(shape)   # (3, 12, 3)
w = pnp.array(np.random.default_rng(0).uniform(0, 2 * np.pi, shape), requires_grad=True)

def ansatz(w):
    qp.StronglyEntanglingLayers(w, wires=range(n))
    return qp.expval(qp.PauliZ(0))

for name, method in [("default.qubit", "backprop"), ("default.qubit", "adjoint"),
                     ("lightning.qubit", "adjoint"), ("default.qubit", "parameter-shift")]:
    q = qp.QNode(ansatz, qp.device(name, wires=n), diff_method=method)
    q(w)                                   # warm-up
    t = time.perf_counter()
    qp.grad(q)(w)
    print(name, method, f"{time.perf_counter() - t:.3f}s")
# our run, four CPU cores:
# default.qubit backprop 0.061s
# default.qubit adjoint 0.081s
# lightning.qubit adjoint 0.013s
# default.qubit parameter-shift 1.212s`,
          note: "Your timings will differ with hardware and load. The ordering, and the large gap to parameter-shift, is the stable part.",
        },
      ],
    },
    {
      id: "pl-templates",
      heading: "Templates, broadcasting and resource counts",
      paragraphs: [
        "Templates are ready-made circuit patterns. The circuits chapter counts them as one of the two kinds of building block a quantum function may contain, alongside single operators. StronglyEntanglingLayers, used in the timing example, is a common ansatz for variational circuits, and its shape class method tells you the array of weights it expects; for three layers on twelve wires our run printed (3, 12, 3), three rotation angles per qubit per layer. Asking the template for its shape, rather than working it out by hand, avoids a whole family of indexing mistakes.",
        "Parameter broadcasting lets one call evaluate a circuit for many parameter values. Passing an array of three angles, 0.1, 0.5 and 1.0, as the first argument of our two-qubit QNode returned three expectation values in one call: 0.97517, 0.86009 and 0.52953. Each is cos of the angle times cos(0.2). Broadcasting is convenient for scanning a parameter or evaluating a batch of training inputs, and on simulators it is faster than a Python loop because the device can handle the batch at once.",
        "qp.specs reports the resources of a QNode for given arguments. For the twelve-qubit template at the device level, our run reported twelve wires, seventy-two gates made up of thirty-six Rot gates and thirty-six CNOTs, one expectation-value measurement and a depth of twenty-five. For the small two-qubit circuit it reported three gates and a depth of two. Checking the gate count and depth before you send a circuit to hardware is cheap, and depth in particular tells you how much noise to expect.",
      ],
    },
    {
      id: "pl-mcm",
      heading: "Mid-circuit measurements and dynamic circuits",
      paragraphs: [
        "The chapter on dynamic quantum circuits describes three tools. qp.measure(wire) measures a qubit in the middle of a circuit and returns a value that later operations can depend on. qp.cond(m, operation) applies an operation only when a condition on measured values holds, and conditions can be expressions such as m == 0. measure also takes reset=True, which returns the measured qubit to the zero state, and postselect, which keeps only the outcomes matching the value you give.",
        "How PennyLane simulates these depends on the mcm_method argument of the QNode. The deferred method uses the deferred measurement principle and adds an auxiliary qubit for each mid-circuit measurement; it is the only method that supports analytic simulation. The one-shot method runs the circuit shot by shot, sampling one branch each time, so it needs finite shots. The tree-traversal method explores the branches with memory that grows with the number of measurements rather than exponentially. If you set nothing, the chapter says default.qubit and lightning.qubit use one-shot for finite shots and deferred for analytic runs.",
        "The extra qubits of the deferred method caught us out. On a device declared with exactly two wires, our two-qubit circuit with one mid-circuit measurement failed with an error saying it contained a wire not found on the device, wire 2. The deferred method had added an auxiliary wire and there was nowhere to put it. Declaring the device without a wires argument, which default.qubit allows, solved the problem. If you fix the number of wires, leave room for one extra per mid-circuit measurement.",
        "With that settled, the results were consistent across methods. Rotating qubit 0 by 0.7, measuring and resetting it, and flipping qubit 1 when the result was one gave an expectation of 0.764842 on qubit 1, which is cos(0.7), and probabilities of exactly one and zero on the reset qubit. The deferred and tree-traversal methods returned the same numbers. With 1,000 shots and a seed of 3, the same circuit gave 0.758 and counted 879 zeros and 121 ones for the measured value. The chapter adds two warnings: dynamic circuits run with shots should be differentiated with finite differences, and the parameter-shift method is not supported with postselection.",
      ],
      code: [
        {
          title: "Measure, reset and act on the result",
          code: `import pennylane as qp

dev = qp.device("default.qubit")   # no fixed wires: the deferred method adds one

@qp.qnode(dev)
def circuit(theta):
    qp.RY(theta, wires=0)
    m = qp.measure(0, reset=True)
    qp.cond(m, qp.PauliX)(wires=1)
    return qp.expval(qp.PauliZ(1)), qp.probs(wires=0)

print(circuit(0.7))   # (np.float64(0.7648421872844884), array([1., 0.]))

@qp.set_shots(shots=1000)
@qp.qnode(qp.device("default.qubit", seed=3))
def sampled(theta):
    qp.RY(theta, wires=0)
    m = qp.measure(0, reset=True)
    qp.cond(m, qp.PauliX)(wires=1)
    return qp.expval(qp.PauliZ(1)), qp.counts(m)

print(sampled(0.7))   # (np.float64(0.758), {0.0: np.int64(879), 1.0: np.int64(121)})`,
          note: "With qp.device(\"default.qubit\", wires=2) the first circuit fails, because the deferred method needs an extra wire.",
        },
      ],
    },
    {
      id: "pl-noise",
      heading: "Noise channels and noise models",
      paragraphs: [
        "A noise channel is not a unitary gate, so not every simulator can apply one. We put a DepolarizingChannel into a circuit on default.qubit and got an error stating that the operator is not supported with default.qubit and has no decomposition. The device built for this is default.mixed, which its API page describes as a Python device for mixed-state simulation; it simulates a density matrix rather than a state vector and supports backpropagation. A density matrix of n qubits has 4 to the power n entries where a state vector has 2 to the power n, so default.mixed runs out of memory at about half as many qubits.",
        "On default.mixed, a depolarising channel with probability p on one qubit of a Bell pair reduced the correlation of Z on both qubits from 1 to 0.8667 at p = 0.1 and to 0.6 at p = 0.3, which is 1 − 4p/3 in both cases. The numbers move smoothly with p, and the channel is differentiable, so you can train a circuit in the presence of noise or fit a noise parameter to data.",
        "Writing channels by hand gets tedious, and the noise module offers a cleaner route. A NoiseModel maps conditions to noise. Conditions are built from helpers such as op_eq, op_in, wires_eq, wires_in and meas_eq, can be combined with and, or and not, and the noise is usually created with partial_wires, which fills in the wires for you. The add_noise transform then inserts the noise into a QNode. In our run, a model that added a depolarising channel with p = 0.1 after every CNOT put one channel on each wire of the CNOT and lowered the Bell correlation from 1.0 to 0.75111, which is 0.8667 squared.",
        "Two practical notes. The default.mixed API page documents a readout_prob argument for readout errors, but in our run with pennylane 0.45.1, passing readout_prob=0.05 raised a TypeError as soon as a measurement was taken, so we could not test it; check the release notes before relying on it. And for mitigation, the noise module provides mitigate_with_zne for zero-noise extrapolation, fold_global for folding the circuit to amplify noise, and richardson_extrapolate for the fit. We did not run these, so the guide stops at naming them.",
      ],
      code: [
        {
          title: "A noise model applied to every CNOT",
          code: `import pennylane as qp

dev = qp.device("default.mixed", wires=2)

@qp.qnode(dev)
def bell_zz():
    qp.Hadamard(0)
    qp.CNOT([0, 1])
    return qp.expval(qp.PauliZ(0) @ qp.PauliZ(1))

condition = qp.noise.op_eq(qp.CNOT)
noise = qp.noise.partial_wires(qp.DepolarizingChannel, 0.1)
model = qp.NoiseModel({condition: noise})

noisy = qp.noise.add_noise(bell_zz, model)
print(bell_zz())   # 0.9999999999999998
print(noisy())     # 0.7511111111111111
print(qp.draw(noisy)())
# 0: ──H─╭●──DepolarizingChannel(0.10)─┤ ╭<Z@Z>
# 1: ────╰X──DepolarizingChannel(0.10)─┤ ╰<Z@Z>`,
        },
      ],
    },
    {
      id: "pl-compile",
      heading: "Compiling circuits with transforms",
      paragraphs: [
        "In PennyLane, compilation is mostly done with transforms, small functions that take a circuit and return a changed one. The compiling chapter lists cancel_inverses, which removes a gate next to its own inverse, commute_controlled, which moves commuting gates past the controls and targets of controlled operations, merge_rotations, which combines consecutive rotations of the same kind, and decompose, which rewrites a circuit into a gate set you choose. Transforms can be stacked as decorators or applied to an existing QNode.",
        "To see them work, we wrote a deliberately wasteful circuit: two Hadamards in a row on wire 0, two RZ rotations on wire 1, two CNOTs in a row, and a final RX. Applying cancel_inverses and then merge_rotations reduced it to just RX(0.2) on wire 0 and RZ(0.5) on wire 1. The double Hadamard and double CNOT cancelled, and the two RZ angles of 0.2 and 0.3 merged into 0.5. The expectation value was the same before and after, 0.980067, which is cos(0.2).",
        "decompose surprised us. Asking it to rewrite a Hadamard and a CNOT into the gate set RX, RY, RZ and CZ turned the Hadamard into three rotations but left the CNOT unchanged, and the reason is that the CNOT operator reports no decomposition of its own in the default system. The compiling chapter describes a newer, graph-based decomposition system that is off by default, switched on with qp.decomposition.enable_graph(), and labelled experimental. With it enabled, the same request produced only rotations, CZ and global phase gates, and the probabilities were still one half for 00 and 11. If you target a specific hardware gate set, check the decomposed circuit rather than assuming every gate was translated.",
      ],
      code: [
        {
          title: "Cancelling and merging",
          code: `import pennylane as qp

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def messy(a):
    qp.Hadamard(0)
    qp.Hadamard(0)
    qp.RZ(a, 1)
    qp.RZ(0.3, 1)
    qp.CNOT([0, 1])
    qp.CNOT([0, 1])
    qp.RX(a, 0)
    return qp.expval(qp.PauliZ(0))

clean = qp.transforms.merge_rotations(qp.transforms.cancel_inverses(messy))
print(qp.draw(clean)(0.2))
# 0: ──RX(0.20)─┤  <Z>
# 1: ──RZ(0.50)─┤
print(messy(0.2), clean(0.2))   # 0.9800665778412413 0.9800665778412415`,
        },
      ],
    },
    {
      id: "pl-qjit",
      heading: "Just-in-time compilation with Catalyst",
      paragraphs: [
        "Every call of a QNode builds and executes a tape in Python. The qjit API page describes qp.qjit as a decorator for just-in-time compilation of hybrid quantum programs, and says it supports two compilers: Catalyst, which works with the JAX interface, and CUDA Quantum. With Catalyst the whole hybrid loop, classical and quantum parts, is compiled together.",
        "The same page lists the devices Catalyst supports: lightning.qubit, lightning.kokkos, lightning.gpu and braket.aws.qubit among them, and it states that default.qubit is not supported. Python control flow is handled by an experimental option called AutoGraph, which converts if, elif, else and for statements; the page notes that AutoGraph requires TensorFlow to be installed and raises an ImportError if it is not. The compiling chapter describes qjit as experimental.",
        "We did not install Catalyst or JAX for this page, so we have not run any compiled code and quote no speed-ups. Our suggestion, given that default.qubit is not supported, is to develop on default.qubit without qjit, move to lightning.qubit once the code works, and try qjit only when a profile shows that time goes into Python rather than into simulation.",
      ],
    },
    {
      id: "pl-plugins",
      heading: "Hardware and other frameworks through plugins",
      paragraphs: [
        "PennyLane does not run hardware itself. It reaches hardware and other simulators through plugins, each of which adds devices you create with qp.device in the usual way. The PennyLane-Qiskit plugin provides qiskit.aer, Qiskit's simulator with its noise models, qiskit.basicsim, and qiskit.remote, which wraps any Qiskit backend. For IBM hardware, its documentation shows saving credentials with QiskitRuntimeService.save_account, picking a backend with least_busy, and passing that backend to qiskit.remote. The token is yours alone and should stay out of code you share.",
        "The Amazon Braket plugin, installed with pip install amazon-braket-pennylane-plugin, provides braket.aws.qubit for Braket's QPUs and managed simulators, braket.local.qubit for the local simulator, and two devices for analog Hamiltonian simulation, braket.aws.ahs and braket.local.ahs. Its README notes that your AWS account must be onboarded to Amazon Braket. The PennyLane-Cirq plugin provides cirq.simulator, cirq.mixedsimulator, cirq.qsim and cirq.qsimh, and cirq.pasqal.",
        "Plugins also carry circuits in. The importing-workflows chapter lists from_qiskit, which converts a Qiskit QuantumCircuit into a PennyLane quantum function and needs the Qiskit plugin; from_qasm for OpenQASM 2; from_qasm3 for OpenQASM 3; from_pyquil and the Quil loaders, which need the Rigetti plugin; and from_qiskit_op, which converts a Qiskit SparsePauliOp. We tested from_qasm3 without any plugin: a short OpenQASM 3 Bell program with two named qubits, mapped to wires 0 and 1, ran inside a QNode and gave probabilities of 0.5 for 00 and 11. Remember the bit-order difference when you compare results with the original Qiskit circuit.",
      ],
      code: [
        {
          title: "Loading an OpenQASM 3 circuit",
          code: `import pennylane as qp

src = """OPENQASM 3.0;
qubit q0;
qubit q1;
h q0;
cx q0, q1;
"""

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def from_qasm():
    qp.from_qasm3(src, {"q0": 0, "q1": 1})()
    return qp.probs()

print(from_qasm())   # [0.5 0.  0.  0.5]`,
        },
      ],
    },
    {
      id: "pl-checklist",
      heading: "A checklist before you trust a result",
      paragraphs: [
        "Check the version and the alias. Print qp.__version__ and compare it with the version a tutorial was written for. Older code uses qml and sets shots on the device; both still run in 0.45.1, but the second prints a deprecation warning, and features such as set_shots do not exist in old versions at all.",
        "Check the bit order. PennyLane puts the first wire on the left of every bit string. A circuit that flips only wire 0 should give probability one at index 2 of a two-wire probs vector. When moving results to or from Qiskit, reverse the strings.",
        "Check the differentiation method. If a QNode uses finite shots, backprop and adjoint will fail; parameter-shift and finite differences will work. If a loss uses sample or counts, the gradient may be silently wrong. Use qp.workflow.get_best_diff_method to see what PennyLane chose, and qp.Tracker to see how many circuits a gradient really costs.",
        "Check the wires. Mid-circuit measurements with the deferred method and the hadamard gradient each need spare wires. If a circuit fails with a wire error that names a wire you never used, that is the cause. Either declare more wires or leave the count open on default.qubit.",
        "Check the device. default.qubit cannot apply noise channels; default.mixed can. lightning.qubit is the faster choice for exact simulation with adjoint gradients, but its adjoint method only handles expectation values. Set the seed on any device whose sampled results you will quote, and compare a sampled result with the exact one before reading meaning into a small difference.",
        "Check the compiled circuit. After decompose, draw the circuit and confirm that every gate is in the gate set you asked for, because some operators have no decomposition in the default system. Count gates and depth with qp.specs before sending anything to hardware.",
      ],
    },
  ],
  refs: [
    { label: "PennyLane documentation, Quantum circuits", url: `${DOC}/introduction/circuits.html`, note: "Rules for quantum functions, creating devices, wire labels, the built-in devices, the qnode decorator, draw and draw_mpl, and set_shots." },
    { label: "PennyLane documentation, qp.QNode", url: `${DOC}/code/api/pennylane.QNode.html`, note: "QNode arguments and defaults: interface, diff_method best, grad_on_execution, cache, max_diff, mcm_method, postselect_mode and shots." },
    { label: "PennyLane documentation, Measurements", url: `${DOC}/introduction/measurements.html`, note: "The measurement functions, which ones are differentiable, lexicographic ordering of probs, and set_shots." },
    { label: "PennyLane documentation, Gradients and training", url: `${DOC}/introduction/interfaces.html`, note: "Supported interfaces, TensorFlow no longer maintained from v0.44, the diff_method options and the optimisers for each interface." },
    { label: "PennyLane documentation, Unsupported gradient configurations", url: `${DOC}/introduction/unsupported_gradients.html`, note: "Backprop and adjoint with shots, device gradients on default.qubit, lightning adjoint for expectation values only, and silently wrong sample gradients." },
    { label: "PennyLane documentation, qp.gradients", url: `${DOC}/code/qp_gradients.html`, note: "The gradient transforms, the six-tape parameter-shift example, and max_diff for higher derivatives." },
    { label: "PennyLane documentation, DefaultQubit", url: `${DOC}/code/api/pennylane.devices.default_qubit.DefaultQubit.html`, note: "Optional wires, the seed argument and its default, backprop and adjoint support, and parallel execution with max_workers." },
    { label: "PennyLane documentation, DefaultMixed", url: `${DOC}/code/api/pennylane.devices.default_mixed.DefaultMixed.html`, note: "The mixed-state simulator, its arguments including readout_prob, and backpropagation support." },
    { label: "Lightning documentation, LightningQubit", url: "https://docs.pennylane.ai/projects/lightning/en/stable/code/api/pennylane_lightning.lightning_qubit.LightningQubit.html", note: "The C++ simulator, its arguments, adjoint differentiation, and the note on finite shots." },
    { label: "Lightning documentation, Lightning plugins", url: "https://docs.pennylane.ai/projects/lightning/en/stable/index.html", note: "lightning.qubit, lightning.kokkos, lightning.amdgpu, lightning.gpu and lightning.tensor and what each targets." },
    { label: "PennyLane documentation, Dynamic quantum circuits", url: `${DOC}/introduction/dynamic_quantum_circuits.html`, note: "measure, cond, reset and postselect; the deferred, one-shot and tree-traversal methods and their defaults and limits." },
    { label: "PennyLane documentation, qp.noise", url: `${DOC}/code/qp_noise.html`, note: "NoiseModel, the conditional helpers, partial_wires, add_noise, and the mitigation functions." },
    { label: "PennyLane documentation, Compiling circuits", url: `${DOC}/introduction/compiling_circuits.html`, note: "The compilation transforms, decompose with a gate set, the experimental graph-based decomposition, and qjit." },
    { label: "PennyLane documentation, qp.qjit", url: `${DOC}/code/api/pennylane.qjit.html`, note: "Catalyst and CUDA Quantum compilers, supported devices, and AutoGraph." },
    { label: "PennyLane documentation, Importing workflows", url: `${DOC}/introduction/importing_workflows.html`, note: "from_qiskit, from_qasm, from_qasm3, the Quil loaders and from_qiskit_op, and the plugins they need." },
    { label: "PennyLane-Qiskit plugin documentation", url: "https://docs.pennylane.ai/projects/qiskit/en/stable/", note: "The qiskit.aer, qiskit.basicsim and qiskit.remote devices and the steps for IBM hardware." },
    { label: "PennyLane-Cirq plugin documentation", url: "https://docs.pennylane.ai/projects/cirq/en/stable/", note: "The cirq.simulator, cirq.mixedsimulator, cirq.qsim, cirq.qsimh and cirq.pasqal devices." },
    { label: "Amazon Braket PennyLane plugin on GitHub", url: "https://github.com/aws/amazon-braket-pennylane-plugin-python", note: "The four Braket devices, the install command, and onboarding an AWS account to Braket." },
    { label: "PennyLane blog, import pennylane as qp", url: "https://pennylane.ai/blog/2026/03/import-pennylane-as-qp-growing-beyond-just-qml/", note: "Why the alias changed from qml to qp, and the statement that qml will keep working." },
    { label: "PennyLane on PyPI", url: "https://pypi.org/project/PennyLane/", note: "Version 0.45.1, released 26 June 2026, Apache-2.0, requires Python 3.11 or later." },
  ],
};
