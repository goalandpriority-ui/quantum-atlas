import type { Algorithm } from "../algorithmTypes";

export const quantumGradientDescentAlgorithm: Algorithm = {
  slug: "quantum-gradient-descent",
  name: "Quantum Gradient Descent",
  year: "2005 (gradient estimation); 2016-2019 (quantum gradient descent for polynomial optimization)",
  inventor: "Stephen Jordan (gradient primitive); Patrick Rebentrost, Maria Schuld, Leonard Wossnig, Francesco Petruccione, and Seth Lloyd",
  category: "machine-learning",
  speedupType: "polynomial",
  difficulty: 5,
  summary: "A quantum approach to the gradient descent optimization technique that underlies most classical machine learning training, offering speedups under specific structural assumptions.",
  problem: "Efficiently finding the minimum of a cost function — the core operation repeated millions of times when training classical machine learning models.",
  howItWorks: "Encodes gradient computations into quantum states using techniques related to the HHL algorithm, exploiting quantum linear algebra subroutines to estimate gradients faster under certain sparsity and conditioning assumptions.",
  realWorldImpact: "Largely theoretical — like other quantum linear algebra speedups, it depends on efficient quantum data loading, which remains a significant unsolved practical bottleneck for real machine learning datasets.",
  lastUpdated: "September 30, 2026",
  overview: [
    "Gradient descent is the workhorse of machine learning: to train a model, you compute the gradient of a loss function and take a small step downhill, repeating many times. Quantum gradient descent aims to speed up pieces of this loop using quantum subroutines, for example by estimating the gradient of a function with far fewer queries or by performing the descent steps on quantum states.",
    "The topic covers several different results. Jordan's 2005 algorithm computes a numerical gradient with a single quantum query. Rebentrost and coauthors showed how to run gradient descent and Newton's method for certain polynomial optimization problems with logarithmic dependence on dimension. And a separate line of work uses the parameter-shift rule to compute gradients of quantum circuits on quantum hardware for variational algorithms.",
  ],
  history: [
    "Stephen Jordan published a quantum algorithm for numerical gradient estimation in Physical Review Letters in 2005. For a smooth function of d variables, a classical computer needs about d plus 1 evaluations to estimate the gradient by finite differences, while Jordan's algorithm needs one evaluation of the function in superposition, using the quantum Fourier transform to read out all partial derivatives at once.",
    "In 2016 Rebentrost, Schuld, Wossnig, Petruccione, and Lloyd posted a paper on quantum gradient descent and Newton's method for constrained polynomial optimization, published in 2019 in the New Journal of Physics. Gilyén, Arunachalam, and Wiebe extended Jordan's work in 2019 to non-smooth functions and optimized the dependence on dimension, and Kerenidis and Prakash gave quantum gradient descent for linear systems and least squares in 2020. Meanwhile, Mitarai, Negoro, Kitagawa, and Fujii in 2018 and Schuld and coauthors in 2019 described the parameter-shift rule for gradients of variational quantum circuits.",
  ],
  intuition: [
    "Jordan's algorithm works because a smooth function is approximately linear near a point. A linear function f of x equal to g dot x has phases that depend linearly on x. If you evaluate f in superposition over a grid of small displacements and store the value in the phase, the grid state carries a phase pattern with slope g. A quantum Fourier transform converts that slope into a measurable string, so one query yields all components of the gradient.",
    "The polynomial optimization algorithms take a different route. They encode the data as quantum states and apply quantum linear algebra, such as HHL-style matrix inversion, to perform a gradient or Newton step in time logarithmic in the dimension. The result is a quantum state encoding the new point, which is then used for the next step, so the whole iteration can stay quantum.",
    "For variational quantum circuits, the gradient with respect to a gate angle can be obtained exactly by running the circuit twice with the angle shifted by plus and minus a fixed amount, then subtracting the expectation values. This costs two runs per parameter, so a circuit with many parameters needs many runs, and noise limits accuracy.",
  ],
  steps: [
    "Define a cost function f of x over d parameters and choose a starting point x0.",
    "In Jordan's version, prepare a superposition over a small grid of displacements, evaluate f once into the phase, and apply an inverse quantum Fourier transform.",
    "Measure the result to read off the gradient estimate, with an accuracy that depends on the grid spacing and the smoothness of f.",
    "Update the parameters by a step against the gradient, scaled by a learning rate.",
    "For a parameterized quantum circuit, instead run two circuits per parameter with shifted angles and compute the gradient from the difference of expectation values.",
    "Repeat until the gradient is small or the cost stops improving.",
  ],
  workedExample: [
    "Suppose f has d = 1,000 parameters and each evaluation of f is expensive. Finite differences need 1,001 evaluations for one gradient. Jordan's algorithm needs one coherent evaluation, plus a quantum Fourier transform over the grid, and returns all 1,000 partial derivatives to a given precision at once.",
    "For a variational circuit with 100 parameters, the parameter-shift rule needs 200 circuit executions per gradient, and each is repeated thousands of times to estimate expectation values. That is why training variational circuits is slow in practice, even though there is no proven quantum speedup for the descent itself.",
  ],
  complexity: [
    { label: "Gradient estimation (Jordan 2005)", value: "One quantum query to a smooth function versus d plus 1 classical queries" },
    { label: "Non-smooth functions (Gilyén et al., 2019)", value: "About square root of d queries, a quadratic improvement over classical bounds" },
    { label: "Polynomial optimization (Rebentrost et al.)", value: "Logarithmic dependence on dimension under assumptions about data access and conditioning" },
    { label: "Variational circuits", value: "Two circuit evaluations per parameter via the parameter-shift rule" },
    { label: "Input requirement", value: "Coherent evaluation of the function or fast quantum access to the data" },
  ],
  hardwareNeeds: [
    "Fault-tolerant hardware and efficient coherent function evaluation for Jordan-style gradients.",
    "Quantum memory for data in polynomial optimization algorithms.",
    "For variational circuits, current noisy devices suffice, but gradients are noisy and expensive.",
  ],
  applications: [
    "Training machine learning models, if efficient quantum data access can be provided.",
    "Optimization of variational quantum eigensolvers and quantum neural networks.",
    "Escaping saddle points and finding critical points in non-convex landscapes, which is an active research topic.",
    "Solving least squares and linear regression problems in a quantum setting.",
  ],
  limitations: [
    "The speedups require coherent function evaluations or quantum data access, which are expensive to implement.",
    "Jordan's algorithm assumes the function is smooth within the grid.",
    "For deep learning, no quantum algorithm yet gives a practical advantage, and classical training uses automatic differentiation that already computes full gradients at low cost.",
    "Barren plateaus make gradients vanishingly small for some variational circuits.",
  ],
  misconceptions: [
    "Quantum gradient descent does not make training neural networks exponentially faster. Speedups are limited to specific settings.",
    "Classical backpropagation already computes a full gradient at about the cost of a few function evaluations, so the d plus 1 comparison applies to black-box functions.",
  ],
  howItCompares: [
    "HHL and quantum linear algebra provide the core machinery for the polynomial optimization algorithms.",
    "VQE and QAOA use classical gradient-based optimizers around a quantum circuit instead of quantum gradient descent.",
    "Quantum natural gradient accounts for the geometry of the parameter space and speeds up variational training.",
  ],
  whyItMatters: [
    "Optimization sits inside almost every machine learning method, so any real quantum speedup here would matter widely. Jordan's gradient algorithm is also a clean example of a quantum speedup from simple Fourier analysis.",
    "The topic is also a useful reminder to compare against the right classical baseline. Backpropagation makes gradients cheap for explicit models, and quantum advantage must be assessed against it.",
  ],
  faq: [
    { q: "What is quantum gradient descent?", a: "A set of quantum methods for speeding up the gradient computation or the descent steps in optimization, including Jordan's one-query gradient algorithm and quantum linear-algebra-based descent for polynomials." },
    { q: "How does Jordan's algorithm work?", a: "It evaluates the function once in superposition over a small grid, stores the value in the phase, and uses the quantum Fourier transform to read out all partial derivatives." },
    { q: "Does it speed up training neural networks?", a: "Not in practice. Backpropagation is efficient classically, and quantum speedups require special assumptions about data access." },
    { q: "What is the parameter-shift rule?", a: "A method for computing exact gradients of a parameterized quantum circuit by running it with the parameter shifted by plus and minus a fixed amount and subtracting the results." },
    { q: "Is it available on current hardware?", a: "The parameter-shift rule is used routinely on today's devices. The asymptotic quantum speedups need fault-tolerant machines." },
  ],
  related: [
    "quantum-natural-gradient",
    "hhl-algorithm",
    "vqe",
    "qaoa",
  ],
};
