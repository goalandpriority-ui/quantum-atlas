export const TROTTER_REVIEWED = "December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "model" | "order" | "error" | "bound" | "cost";
};

export type TrotterGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: TSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "R. Feynman, “Simulating physics with computers” (1982)", note: "The proposal that a quantum system is best simulated by a quantum computer.", href: "/research/feynman-simulating-physics-1982" },
  { label: "S. Lloyd, “Universal quantum simulators” (1996)", note: "Showed that a quantum computer can simulate local Hamiltonians efficiently, using the product-formula idea described here.", href: "/research/lloyd-universal-quantum-simulators-1996" },
  { label: "M. Suzuki, work on fractal decompositions of exponential operators (early 1990s)", note: "The source of the higher-order product formulas, including the fourth-order one in this lab. Cited from memory." },
  { label: "A. Childs, Y. Su, M. Tran, N. Wiebe and S. Zhu, “Theory of Trotter error with commutator scaling” (2021)", note: "Bounds on product-formula error in terms of commutators of the Hamiltonian’s terms. Cited from memory." },
  { label: "E. Campbell, “Random compiler for fast Hamiltonian simulation” (2019)", note: "The qDRIFT method, which samples terms at random. Cited from memory." },
  { label: "G. H. Low and I. Chuang, “Optimal Hamiltonian simulation by quantum signal processing” (2017)", note: "A method whose cost grows additively in time and in the log of the inverse error.", href: "/research/low-chuang-optimal-hamiltonian-simulation-2017" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, section 4.7", note: "The textbook treatment of Trotter formulas and simulation of quantum systems." },
];

export const guides: TrotterGuide[] = [
  {
    slug: "what-is-hamiltonian-simulation",
    title: "What is Hamiltonian simulation?",
    summary: "Hamiltonian simulation means building a circuit that makes a quantum system evolve the way a given Hamiltonian says it should. It is the problem Feynman posed, and the one quantum computers were first expected to solve.",
    minutes: 9,
    sections: [
      {
        h: "The task",
        p: [
          "A Hamiltonian H is a matrix that describes the energy of a quantum system. Given a starting state, the system evolves in time by the rule that the state at time t is exp(−iHt) applied to the starting state. Hamiltonian simulation is the task of building a quantum circuit that applies this operator, or a close approximation, using a limited set of gates.",
          "It sounds like the circuit should be easy, because exp(−iHt) is a unitary matrix, and any unitary can in principle be written as gates. The difficulty is size. For n spins the matrix has 2^n rows. A general unitary of this size needs a number of gates that grows exponentially with n. The point of Hamiltonian simulation is that for Hamiltonians of a physical kind, a short circuit exists.",
        ],
        formula: ["state at time t  =  e^(−iHt) · state at time 0"],
      },
      {
        h: "Why it matters",
        p: [
          "Richard Feynman raised the idea in 1982: a classical computer storing a quantum state needs memory that doubles with every particle, but a quantum computer can hold it directly. Seth Lloyd showed in 1996 that for Hamiltonians built from local interactions, the circuit can be made efficient. This remains the cleanest example of a task where quantum computers are expected to have an advantage over classical ones, and it is the basis for proposals in chemistry and materials science.",
          "The claim that the advantage will be practical is a separate matter. It depends on the exact molecule or material, on the size of the circuit after error correction, and on the quality of classical methods, which keep improving. See the hype-cycle pages on this site for a sober view. The lab here deals only with the mathematics of the circuit and its error.",
        ],
      },
      {
        h: "What makes a Hamiltonian easy to simulate",
        p: [
          "Most Hamiltonians of interest are a sum of simple pieces: H = H₁ + H₂ + … + H_m. Each piece acts on only a few spins, or the pieces form a few groups where everything inside a group commutes. For such a piece the exponential exp(−iH_j t) is a short circuit. A chain of two-spin interactions is the simplest example, and the three chains in the lab have this shape.",
          "If all pieces commuted with one another, the exponential of the sum would equal the product of the exponentials, and the simulation would be exact. The difficulty comes from pieces that do not commute. Then exp(−i(A + B)t) differs from exp(−iAt)·exp(−iBt), and the whole subject of product formulas is about controlling the gap.",
        ],
        table: "model",
      },
      {
        h: "The two big families of methods",
        list: [
          "Product formulas, also called Trotter or Trotter–Suzuki formulas. Chop the time into r small steps and in each step apply the pieces one after another. Simple, uses no extra qubits, and the error shrinks as r grows. This lab is about them.",
          "Methods based on a different idea, such as qubitization and quantum signal processing, or the random method qDRIFT. They can have a better dependence on the target accuracy, at the price of more complicated circuits and extra qubits. The guide on methods beyond Trotter says more.",
        ],
      },
      {
        h: "What the lab does",
        p: [
          "The lab simulates small chains of 2 to 4 spins exactly, with a full matrix, so it can compute the true evolution and the product-formula evolution side by side and measure the difference. This is only possible because the systems are small. For 40 spins the full matrix would have more entries than there are atoms in a grain of sand, which is the very reason a quantum computer is wanted.",
        ],
        callout: "Hamiltonian simulation is a circuit design problem with a measurable error. The lab measures that error exactly, on systems small enough to check.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: change the model and the number of steps", href: "/hamiltonian-simulation-lab" },
      { label: "Algorithm page: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
      { label: "Dictionary: Hamiltonian", href: "/dictionary/hamiltonian" },
    ],
    faq: [
      { q: "Is Hamiltonian simulation the same as simulating a quantum computer on a classical one?", a: "No. It is the reverse: using a quantum circuit to imitate the time evolution of some other quantum system." },
      { q: "Why not just write the whole unitary as gates?", a: "For n spins the unitary has 2 to the power n rows, and a generic one needs exponentially many gates. Physical Hamiltonians have structure that allows a short circuit." },
      { q: "Who first showed it is efficient?", a: "Lloyd, in 1996, for local Hamiltonians. Feynman had proposed the idea in 1982 without a method." },
    ],
    related: ["trotter-formula-from-scratch", "simulating-ising-and-heisenberg-chains", "beyond-trotter-other-simulation-methods"],
  },
  {
    slug: "trotter-formula-from-scratch",
    title: "The Trotter formula from scratch",
    summary: "Why exp(A + B) is not exp(A)·exp(B), how slicing time into r pieces repairs the gap, and why the first-order error shrinks like one over r.",
    minutes: 10,
    sections: [
      {
        h: "The problem with adding exponents",
        p: [
          "For ordinary numbers a and b, e^(a+b) = e^a · e^b. For matrices this holds only if the matrices commute: AB = BA. In general it fails. The simplest way to see how it fails is to expand both sides to second order in a small step τ:",
        ],
        formula: [
          "e^(−i(A+B)τ)  =  1 − i(A+B)τ − ½(A+B)²τ² + …",
          "e^(−iAτ) e^(−iBτ)  =  1 − i(A+B)τ − ½(A² + 2AB + B²)τ² + …",
        ],
        list: [
          "The terms of order τ agree: both have −i(A + B)τ.",
          "At order τ² the first has −½(A² + AB + BA + B²) and the second has −½(A² + 2AB + B²). Their difference is −½(AB − BA)τ², with the commutator [A, B] = AB − BA.",
        ],
      },
      {
        h: "The error of one step",
        p: [
          "So one step of the product e^(−iAτ)e^(−iBτ) differs from the true e^(−i(A+B)τ) by an operator of size about ½‖[A, B]‖τ². If the commutator is zero the step is exact. If it is not, the step makes a small error that grows as the square of the step size.",
          "This is the key fact: the error per step is of order τ². It is not of order τ, as it would be if the two sides merely agreed to leading order. The product formula is correct to first order in τ and wrong from the second order on.",
        ],
      },
      {
        h: "Slice the time",
        p: [
          "To simulate a long time t, split it into r equal steps of size τ = t/r and apply the product formula r times. The identity to use is exp(−iHt) = (exp(−iHt/r))^r, which is exact. Replace each factor by the product formula, which has an error of order (t/r)². After r steps the errors add up, at worst, to r times the per-step error: r · (t/r)² = t²/r.",
          "That gives the Trotter formula and its error bound: the error of the first-order formula after r steps is at most t²/(2r) times the norm of the commutator [A, B]. The error shrinks like 1/r. Doubling the number of steps halves the error, which is the straight line of slope −1 on the lab’s Scaling tab.",
        ],
        formula: ["(e^(−iAt/r) e^(−iBt/r))^r  →  e^(−i(A+B)t)  as r → ∞,   error ≤ (t² / 2r) · ‖[A, B]‖"],
      },
      {
        h: "Checking the bound against the lab",
        p: [
          "The table compares the bound with the actual first-order error for the 3-qubit transverse-field Ising chain, where ‖[A, B]‖ = 5.657. For a tiny evolution, t = 0.05 in one step, the ratio is 0.998, so the bound is essentially exact. For t = 1 and r = 400 the actual error is 0.39 of the bound. For t = 4 it is 0.05 of the bound.",
        ],
        table: "bound",
      },
      {
        h: "Why the bound is loose at long times",
        p: [
          "The bound adds up the per-step errors as if every one pointed the same way. In reality each step’s error operator is rotated by the evolution that came before it, so errors from different steps partly cancel. The longer the time, the more they cancel, and the further the actual error falls below the bound. This is a known feature of product formulas, and one reason that modern error analyses work harder than the simple bound above. For the numbers in this table, the cancellation has made the actual error between 2.5 and 20 times smaller than the bound in the cases shown.",
          "None of this makes the bound wrong. It is a guarantee, and a correct guarantee that is not tight is still a guarantee. It does mean that a designer who budgets steps by the bound will use more steps than the error actually needs.",
        ],
        callout: "One step is right to first order and wrong at second order. Slicing the time into r steps turns an error of order 1/r² per step into an error of order 1/r in total.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: compare the actual error with the bound", href: "/hamiltonian-simulation-lab" },
      { label: "Calculator: Trotter error and step count", href: "/calculators/trotter-error-step-calculator" },
    ],
    faq: [
      { q: "Why is the commutator what matters?", a: "If A and B commute the product formula is exact. The commutator measures exactly how far the two operators are from commuting." },
      { q: "Is the bound the real error?", a: "It is an upper bound. It is almost exact for very short evolutions and can be loose by a factor of 20 at long times." },
      { q: "What is the name of the formula?", a: "The Lie–Trotter product formula, after Sophus Lie and Hale Trotter. The version for quantum simulation is credited to Lloyd (1996)." },
    ],
    related: ["what-is-hamiltonian-simulation", "second-and-fourth-order-formulas", "how-trotter-error-scales"],
  },
  {
    slug: "second-and-fourth-order-formulas",
    title: "Second-order and fourth-order product formulas",
    summary: "A symmetric arrangement of the same exponentials cancels the first error term and gives error shrinking like 1/r². Suzuki’s recursion gives 1/r⁴. See the formulas and what they cost.",
    minutes: 9,
    sections: [
      {
        h: "Symmetry cancels the leading error",
        p: [
          "The first-order step e^(−iAτ)e^(−iBτ) is lopsided: A comes first and B second. Reverse the order and the commutator term changes sign. Averaging the two orders would cancel the leading error, and a symmetric product does the same job with fewer factors: half a step of A, a full step of B, half a step of A.",
        ],
        formula: ["S₂(τ)  =  e^(−iAτ/2) · e^(−iBτ) · e^(−iAτ/2)"],
      },
      {
        h: "What that buys",
        p: [
          "The second-order step has an error of order τ³ instead of τ². After r steps of size t/r the total error is of order t³/r², so doubling r cuts the error by four. The lab’s first table shows it for the 3-qubit Ising chain at t = 1: the second-order error is 1.09 at r = 1, 5.43e-2 at r = 4, 3.33e-3 at r = 16 and 5.20e-5 at r = 128.",
          "The cost is three exponentials per step instead of two. But the two half-steps of A at the ends of neighbouring steps sit next to each other and can be merged into one full step of A. After merging, the second-order formula costs about one extra layer of A over r steps, not r extra layers. That merge is why the second-order formula is the usual workhorse.",
        ],
        table: "order",
      },
      {
        h: "Suzuki’s recursion to higher order",
        p: [
          "Masuo Suzuki found a way to build a formula of order 2k + 2 out of one of order 2k, by combining five copies with carefully chosen step sizes. For the fourth-order formula, take the second-order step S₂ and form:",
        ],
        formula: ["S₄(τ)  =  S₂(pτ) · S₂(pτ) · S₂((1 − 4p)τ) · S₂(pτ) · S₂(pτ),   p = 1 / (4 − 4^(1/3))"],
        list: [
          "The five step sizes sum to τ: four of size pτ ≈ 0.4145τ and one of size (1 − 4p)τ ≈ −0.6580τ.",
          "The middle factor has a negative step size. It runs that piece of the evolution backwards in time. On a quantum computer a backwards step costs the same as a forward one, because it is just the inverse circuit.",
          "The choice of p makes the second-order error terms cancel, leaving an error of order τ⁵ per step and t⁵/r⁴ in total.",
        ],
      },
      {
        h: "Reading the numbers",
        p: [
          "The table of errors shows the fourth-order formula at r = 1 with error 0.22, already better than the first-order formula at r = 4. At r = 16 it is 1.2e-6, against 6.9e-2 for first order. By r = 128 the fourth-order error is 2.9e-10, which is several orders of magnitude below the first-order value of 8.6e-3.",
          "Each fourth-order step costs five second-order steps, which is 15 exponentials for two groups before merging. The higher order pays off when the target accuracy is tight, and loses when it is loose. The cost guide shows where the crossover is for the Ising chain.",
        ],
        table: "error",
      },
      {
        h: "Even higher orders",
        p: [
          "The same recursion gives orders 6, 8 and beyond, with a cost per step that grows by a factor of five each time. There is a trade-off: a higher-order formula needs fewer steps but each step costs more, and the best order depends on the accuracy you need. For the very high accuracies used in long simulations, higher orders are worth it. For modest accuracy, second order is hard to beat. The constants also matter, and they depend on the commutators of the particular Hamiltonian, which a general statement cannot capture.",
        ],
        callout: "Order p means the error falls like 1/r^p. A higher order costs more per step, so the best choice depends on how accurate you need to be.",
      },
    ],
    tryIt: [
      { label: "Lab, Scaling of the error tab: three orders on one log-log plot", href: "/hamiltonian-simulation-lab" },
      { label: "Algorithm page: Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    ],
    faq: [
      { q: "Why is there a negative step in the fourth-order formula?", a: "It is what makes the second-order error terms cancel. Running part of the evolution backwards is allowed, since it uses the inverse circuit." },
      { q: "Can the half steps always be merged?", a: "Yes for the two-group case. Neighbouring half steps of the same group combine into one full step, which saves a layer for every step after the first." },
      { q: "Is higher order always better?", a: "No. At loose accuracy a lower order is cheaper. The crossover depends on the Hamiltonian and the target error." },
    ],
    related: ["trotter-formula-from-scratch", "how-trotter-error-scales", "how-many-steps-and-gates"],
  },
  {
    slug: "how-trotter-error-scales",
    title: "How Trotter error scales: slopes you can measure",
    summary: "On a log-log plot the error of an order-p formula is a straight line of slope −p. Here the slopes are measured, the numerical floor is explained, and the commutator picture is tied to the numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the theory predicts",
        p: [
          "If a formula has order p, then its error after r steps behaves like C/r^p for a constant C that depends on the Hamiltonian and the time. Take logarithms: log(error) = log C − p·log r. On a plot with both axes logarithmic, this is a straight line of slope −p. First order gives −1, second order −2, fourth order −4.",
          "The line only appears once r is large enough that the leading term dominates. For small r the error can be of order 1, because the formula is being used outside the regime where it works.",
        ],
      },
      {
        h: "What the lab measures",
        p: [
          "On the 3-qubit transverse-field Ising chain at t = 1, a straight-line fit to log error against log r gives slopes of −1.003 for first order over r from 16 to 128, −2.002 for second order over r from 8 to 64, and −3.97 for fourth order over r from 4 to 32. These match −1, −2 and −4 to within a few percent. The Scaling tab fits the slope from r = 4 onwards and shows the number for your own choice of model and time.",
          "The values are measured, not derived: they come from the exact simulation and a least-squares line. They confirm the theory for this system, and the lab lets you try the other models.",
        ],
        table: "error",
      },
      {
        h: "The numerical floor",
        p: [
          "The fourth-order curve falls so fast that at large r the true error would drop below what double-precision arithmetic can resolve, about 1e-14 to 1e-16 for these matrices. Beyond that point the numbers are dominated by rounding, and the curve flattens. The lab fits only the part of the curve above 1e-11 and says so when nothing is left to fit. A flat tail at the end of the fourth-order line is a limit of the calculator, and not a property of the formula.",
        ],
      },
      {
        h: "Where commutators enter",
        p: [
          "The constant C is built from commutators. For first order it is governed by ‖[A, B]‖. For second order it involves nested commutators such as [A, [A, B]] and [B, [A, B]], and for fourth order, commutators nested four deep. A Hamiltonian whose groups nearly commute has a small C, so the formula is accurate with few steps. A Hamiltonian with strongly non-commuting groups has a large C.",
          "Recent theory, such as the commutator-scaling analysis by Childs and co-authors, shows that for local Hamiltonians the error depends on these nested commutators in a way that is much better than naive bounds suggest. This page cites that work from memory and does not reproduce it. The practical lesson is simple: the cost of a simulation is set by how badly the pieces fail to commute, not by how many there are.",
        ],
      },
      {
        h: "A zero-error case",
        p: [
          "In the lab, choose the Heisenberg chain with 2 qubits. The XX, YY and ZZ groups commute with one another on two sites, so the product formula is exact at r = 1, and the error shown is at the floor. Move to 3 qubits and the groups stop commuting, giving an error of 0.15 for first order at r = 8, 1.6e-2 for second order and 2.7e-5 for fourth order. This contrast is a quick way to see that the error is entirely a commutator effect.",
        ],
        callout: "The error is a measure of non-commutation. Make the pieces commute and it vanishes, whatever the formula.",
      },
    ],
    tryIt: [
      { label: "Lab, Scaling of the error tab: read the fitted slopes", href: "/hamiltonian-simulation-lab" },
      { label: "Lab, Error against steps tab: Heisenberg with 2 qubits, then 3", href: "/hamiltonian-simulation-lab" },
    ],
    faq: [
      { q: "Why does the fourth-order line flatten?", a: "It reaches the limit of double-precision arithmetic, about 1e-14 to 1e-16. That is a calculator limit, not a physical one." },
      { q: "Do the slopes depend on the Hamiltonian?", a: "The slopes do not; they are set by the order. The constant, which sets where the line sits, does depend on the Hamiltonian." },
      { q: "Does the slope hold for very small r?", a: "No. For small r the error is not yet in the regime where the leading term dominates." },
    ],
    related: ["trotter-formula-from-scratch", "second-and-fourth-order-formulas", "how-many-steps-and-gates"],
  },
  {
    slug: "how-many-steps-and-gates",
    title: "How many Trotter steps, and how many gates?",
    summary: "Turn an error target into a step count and a CNOT count, and see exactly where the higher-order formulas start to pay for themselves.",
    minutes: 9,
    sections: [
      {
        h: "From an error target to a circuit",
        p: [
          "The question a designer asks is not how fast the error falls but how many gates are needed to reach a given accuracy. The lab answers it by search. For each formula it finds the fewest steps r whose operator-norm error is at most the target, then counts the gates in the circuit made of r steps.",
          "For the transverse-field Ising chain, a ZZ rotation on a bond costs two CNOT gates and one single-qubit rotation (a CNOT, an Rz rotation on the target, and a second CNOT). An X rotation on one spin is a single-qubit gate. A layer of all ZZ bonds on n spins therefore costs 2(n − 1) CNOT gates, and a layer of X rotations costs n single-qubit gates.",
        ],
      },
      {
        h: "The layer count",
        list: [
          "First order, r steps: r layers of ZZ and r layers of X.",
          "Second order, r steps, with neighbouring half layers merged: r + 1 layers of ZZ and r layers of X.",
          "Fourth order, r steps, with merging: 5r + 1 layers of ZZ and 5r layers of X, because each step is five second-order steps.",
        ],
        p: ["These counts are this page’s own accounting. A real compiler might find further savings, and hardware connectivity might add swap gates."],
      },
      {
        h: "The result for a 3-qubit Ising chain",
        p: [
          "The table shows t = 1, J = h = 1 and a range of targets. Look along the row for 1e-3. First order needs 1,101 steps and 4,404 CNOT gates. Second order needs 30 steps and 124 CNOT gates. Fourth order needs 3 steps and 64 CNOT gates. For 1e-4, the first-order formula needs more than 4,096 steps, which is past the lab’s search limit, while second order needs 93 steps (376 CNOT gates) and fourth order 6 steps (124 CNOT gates).",
          "At the tightest target in the table, 1e-6, second order needs 924 steps and 3,700 CNOT gates. Fourth order needs 17 steps and 344 CNOT gates, about eleven times fewer.",
        ],
        table: "cost",
      },
      {
        h: "Where higher order does not pay",
        p: [
          "The top rows tell the other half of the story. At a target of 0.1, second order uses 3 steps and 16 CNOT gates, while fourth order uses 2 steps and 44. At 1e-2 the two tie at 44. Fourth order only pulls ahead from 1e-3 onward in this example. A fourth-order step is five second-order steps, so unless the accuracy is tight, you pay for the extra factors and gain nothing.",
          "That is the general shape of the trade-off. Higher order wins when the target is tight, the time is long, or both. For a rough simulation, the second-order formula is a sound default.",
        ],
      },
      {
        h: "What this does not include",
        list: [
          "Hardware noise. A real device has an error per gate, so more gates means more error. The error budget has to be shared between the Trotter error and the hardware error, and with noise the best number of steps is smaller than the noiseless search suggests. The Noise Lab shows how errors accumulate.",
          "State-specific accuracy. The operator-norm error is the worst case over all states. For a particular starting state and observable, the useful error is often much smaller. The lab shows both on the Error against steps tab.",
          "System size. These numbers are for 3 qubits. For larger chains the commutator constants grow, though for local Hamiltonians the growth is moderate, a point the literature on commutator scaling develops.",
        ],
        callout: "The right formula depends on the target. For loose accuracy use second order. For tight accuracy the higher orders save a large factor of gates.",
      },
    ],
    tryIt: [
      { label: "Lab, Gate cost tab: change the target error and read the counts", href: "/hamiltonian-simulation-lab" },
      { label: "Calculator: Trotter error and step count", href: "/calculators/trotter-error-step-calculator" },
      { label: "Quantum Noise Lab: how errors add up in a deep circuit", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why does second order often win at loose accuracy?", a: "A fourth-order step is five second-order steps. If the target is loose, a few second-order steps already suffice and the extra factors only add cost." },
      { q: "Are these gate counts what a compiler would give?", a: "No. They are a simple accounting with merged layers and no hardware connectivity limits." },
      { q: "Does fewer CNOT gates mean less noise?", a: "In general yes, since each two-qubit gate adds error. The best step count with noise is smaller than the noiseless search suggests." },
    ],
    related: ["second-and-fourth-order-formulas", "how-trotter-error-scales", "beyond-trotter-other-simulation-methods"],
  },
  {
    slug: "simulating-ising-and-heisenberg-chains",
    title: "Simulating Ising and Heisenberg chains",
    summary: "How a spin chain Hamiltonian is split into groups of commuting terms, what the circuit for each group looks like, and why a two-site Heisenberg chain has no Trotter error at all.",
    minutes: 9,
    sections: [
      {
        h: "Grouping the terms",
        p: [
          "A product formula works with pieces whose exponentials are easy. Terms that commute can be collected into a group and exponentiated together, since the exponential of a sum of commuting terms is the product of their exponentials. The art of the decomposition is to use as few groups as possible, because the error comes from the commutators between groups.",
          "The transverse-field Ising chain splits naturally into two groups: all the ZZ couplings, which commute with each other because they are all diagonal in the Z basis, and all the X field terms, which commute with each other because each acts on a different spin. Two groups, one commutator ‖[A, B]‖, one error constant.",
        ],
        formula: ["H = −J Σ Z_i Z_{i+1}  −  h Σ X_i      A = ZZ couplings,  B = X field"],
      },
      {
        h: "The circuit for each group",
        list: [
          "X field group: one rotation about the X axis on each spin, by an angle proportional to h·τ. A single-qubit gate per spin, and all in parallel.",
          "ZZ group: for each bond, a CNOT from spin i to spin i + 1, a rotation about Z on spin i + 1, and a second CNOT. This is the standard way to implement the two-spin rotation exp(iθ Z⊗Z). Bonds that do not share a spin can run in parallel, so a chain needs two rounds of ZZ rotations (even bonds, then odd bonds).",
        ],
        p: ["The count for the lab’s cost tab follows from this: each bond costs 2 CNOT gates and 1 rotation, each spin costs 1 rotation. These are exact for the construction shown."],
      },
      {
        h: "The Heisenberg and XXZ chains",
        p: [
          "The Heisenberg chain has three kinds of coupling on every bond: XX, YY and ZZ. A natural split has three groups, with each group containing all the bonds of one type. Within a group the terms commute: XX on one bond and XX on another, for example. Between groups they do not, so the formula has an error.",
          "The XXZ chain is the same with the ZZ strength scaled by an anisotropy Δ. At Δ = 0 it becomes the XY chain. The lab fixes Δ at 0.5, a value between the XY chain and the isotropic Heisenberg chain.",
        ],
      },
      {
        h: "A chain of two sites: error zero",
        p: [
          "On two spins there is just one bond, and the operators X⊗X, Y⊗Y and Z⊗Z commute with one another. For example, X⊗X and Z⊗Z each anticommute on a single spin, and with two spins the two sign flips cancel, so the products commute. So the three groups commute, and the product formula is exact at r = 1. The lab shows an error at the numerical floor, near 1e-14. The same chain with three spins has bonds that share a spin, so a Pauli on the shared spin can anticommute, and the error appears: the lab gives 0.15 for first order at r = 8.",
          "This is the clearest example in the lab of the rule that the error measures non-commutation. It is also a warning that small systems can mislead: a conclusion drawn from two spins may not hold for three.",
        ],
      },
      {
        h: "How the numbers scale with chain length",
        p: [
          "For a chain of n spins, the number of terms grows linearly with n, but the commutator between the ZZ group and the X group grows with the number of bonds that meet a field term, which is also linear in n. The lab stops at 4 spins because the exact matrix has 16 × 16 entries and the browser must exponentiate several of them for each point on a plot. For large chains the exact method fails, and the check has to come from smaller systems or from the theory.",
        ],
        callout: "The decomposition into groups is a design choice. Fewer groups and groups that nearly commute both reduce the Trotter error.",
      },
    ],
    tryIt: [
      { label: "Lab, Error against steps tab: switch among the three chains", href: "/hamiltonian-simulation-lab" },
      { label: "Learn: Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
      { label: "Dictionary: quantum chemistry simulation", href: "/dictionary/quantum-chemistry-simulation" },
    ],
    faq: [
      { q: "Why do the ZZ terms commute?", a: "They are all diagonal in the Z basis, and diagonal matrices always commute." },
      { q: "How is the two-spin ZZ rotation built?", a: "With two CNOT gates and a Z rotation on the target between them." },
      { q: "Is the lab’s X field a real magnetic field?", a: "It is the transverse field of the standard Ising model. In hardware it corresponds to a rotation of each qubit about the X axis." },
    ],
    related: ["what-is-hamiltonian-simulation", "how-many-steps-and-gates", "simulate-hamiltonian-evolution-in-code"],
  },
  {
    slug: "beyond-trotter-other-simulation-methods",
    title: "Beyond Trotter: qDRIFT, qubitization and quantum signal processing",
    summary: "Product formulas are simple but their cost grows quickly with accuracy. Other methods change the trade-off. This guide sketches three of them and what each gives up.",
    minutes: 8,
    sections: [
      {
        h: "Why look further",
        p: [
          "A product formula of order p needs a number of steps that grows like (1/ε)^(1/p) for target error ε. A fourth-order formula needs about the fourth root of the inverse error. That is a polynomial dependence on the accuracy. The methods below achieve a cost that grows only with the logarithm of the inverse error, which matters when the accuracy needed is high. The statements in this guide are results from the literature, written from memory with references listed, and it is worth reading the original papers for conditions and constants.",
        ],
      },
      {
        h: "Random sampling: qDRIFT",
        p: [
          "Campbell’s qDRIFT method, from 2019, picks the terms of the Hamiltonian at random, with probabilities in proportion to their strengths, and applies a short evolution for each pick. It uses no extra qubits and the circuit is very simple. The error depends on the sum of the strengths of all the terms and not on how well they commute, which makes it attractive for Hamiltonians with a huge number of terms, such as those from chemistry. The price is that the error shrinks only like one over the number of steps, a slope of −1 like the first-order formula, so it is not suited to very high accuracy.",
        ],
      },
      {
        h: "Linear combinations and qubitization",
        p: [
          "Another family writes the Hamiltonian as a linear combination of unitary operators and builds a circuit that applies it using extra helper qubits. A construction called qubitization turns this into a walk-like operator whose eigenvalues are simple functions of the eigenvalues of H. The evolution operator exp(−iHt) can then be built from it with a cost that grows additively in the time and in the logarithm of 1/ε. Low and Chuang’s 2017 paper on optimal Hamiltonian simulation showed this scaling with quantum signal processing.",
          "The cost is more qubits, a more complicated circuit, and a prefactor that depends on the sum of the coefficients of the Hamiltonian. For a modest accuracy on a small system, a well-tuned second-order Trotter circuit can be shorter than these methods in practice. The crossover depends on the system, and one should not assume that the better asymptotic scaling gives the smaller circuit.",
        ],
      },
      {
        h: "What this means for the lab",
        list: [
          "The lab measures the Trotter family directly and exactly, so you can see its constants on small systems.",
          "It does not simulate qDRIFT or qubitization. Their advantages show up at accuracies and sizes the lab does not reach.",
          "The honest comparison among methods needs the full gate counts, including error correction overhead. Published resource estimates for chemistry compare them, and I would read those papers and not trust a rule of thumb.",
        ],
        callout: "Product formulas are the simplest method and the easiest to check. Methods with better scaling exist, and they cost more in complexity.",
      },
      {
        h: "A fair summary",
        p: [
          "For small and medium accuracy, product formulas of second or fourth order are still a standard choice, and they are the right place to learn the subject. For long, high-accuracy simulations on a fault-tolerant machine, the logarithmic methods are expected to win. Where exactly the line falls is an active research question, and the answer changes as new Trotter error analyses and new algorithms appear.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Low and Chuang, optimal Hamiltonian simulation", href: "/research/low-chuang-optimal-hamiltonian-simulation-2017" },
      { label: "People: Seth Lloyd", href: "/people/seth-lloyd" },
      { label: "Hype cycle: fault-tolerant chemistry and materials", href: "/hype-cycle/fault-tolerant-chemistry-and-materials" },
    ],
    faq: [
      { q: "Is Trotter obsolete?", a: "No. It is simple, needs no extra qubits, and is still competitive at modest accuracy. Other methods win at high accuracy." },
      { q: "What is the main appeal of qDRIFT?", a: "Its error depends on the total strength of the terms, not on how they fail to commute, and the circuit is simple." },
      { q: "What does logarithmic in 1/ε mean?", a: "Adding a fixed number of resources divides the error by a constant factor, so very small errors become affordable." },
    ],
    related: ["what-is-hamiltonian-simulation", "how-many-steps-and-gates", "second-and-fourth-order-formulas"],
  },
  {
    slug: "simulate-hamiltonian-evolution-in-code",
    title: "Simulate Hamiltonian evolution in code",
    summary: "A short NumPy program that builds the 3-qubit Ising chain, computes the exact evolution and two product formulas, and reproduces the lab’s error numbers.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The code builds the two groups with Kronecker products, gets the exact evolution from an eigendecomposition, forms the first- and second-order steps, raises them to the r-th power, and measures the difference in the operator norm. Everything uses plain NumPy.",
        ],
        code: `import numpy as np

I = np.eye(2); X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1])

def op(n, site_ops):
    out = np.array([[1.0]])
    for q in range(n):
        out = np.kron(out, site_ops.get(q, I))
    return out

def tfim_groups(n, J=1.0, h=1.0):
    A = sum(-J * op(n, {i: Z, i + 1: Z}) for i in range(n - 1))   # ZZ couplings
    B = sum(-h * op(n, {i: X}) for i in range(n))                  # transverse field
    return A, B

def expih(H, t):                       # exp(-i H t) for Hermitian H
    w, V = np.linalg.eigh(H)
    return (V * np.exp(-1j * w * t)) @ V.conj().T

def trotter(A, B, t, r, order):
    tau = t / r
    if order == 1:
        step = expih(A, tau) @ expih(B, tau)
    elif order == 2:
        step = expih(A, tau / 2) @ expih(B, tau) @ expih(A, tau / 2)
    return np.linalg.matrix_power(step, r)

A, B = tfim_groups(3)
t = 1.0
exact = expih(A + B, t)
for r in (1, 8, 64):
    e1 = np.linalg.norm(exact - trotter(A, B, t, r, 1), 2)
    e2 = np.linalg.norm(exact - trotter(A, B, t, r, 2), 2)
    print(f"r={r:3d}  first {e1:.3e}  second {e2:.3e}")
comm = A @ B - B @ A
print("||[A,B]|| =", round(float(np.linalg.norm(comm, 2)), 4))
print("bound t^2/(2r)||[A,B]|| at r=8:", f"{t**2 / (2 * 8) * np.linalg.norm(comm, 2):.3e}")`,
        callout: "This script was run before publishing. Output: r=1 first 1.438e+00 second 1.091e+00; r=8 first 1.398e-01 second 1.338e-02; r=64 first 1.722e-02 second 2.080e-04; ‖[A,B]‖ = 5.6569; bound at r=8 is 3.536e-01. The lab’s Error against steps tab gives the same numbers for the Ising chain, 3 qubits, t = 1.",
      },
      {
        h: "What to check in the output",
        list: [
          "First-order error falls from 1.40e-1 at r = 8 to 1.72e-2 at r = 64, which is a factor of 8.1 for an 8-fold increase in r: slope −1.",
          "Second-order error falls from 1.34e-2 to 2.08e-4, a factor of 64: slope −2.",
          "The commutator norm 5.6569 is 4√2, a clean value, which suggests the code is right. The lab shows the same.",
          "At r = 8 the bound is 0.354 and the actual first-order error is 0.140, which is 40 percent of the bound.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Applying the factors in the wrong order. The order of A and B matters for first order. Reversing it gives a different, equally accurate formula with a different error.",
          "Using np.exp on the matrix. That exponentiates each entry separately, not the matrix. Use an eigendecomposition or scipy.linalg.expm.",
          "Forgetting the minus sign and the imaginary unit in exp(−iHt). Without them the matrix is not unitary and its norm grows.",
          "Measuring the error with a different norm. The lab uses the largest singular value of the difference, which is np.linalg.norm(…, 2). The Frobenius norm is larger.",
          "Treating the product as a circuit without checking connectivity. These matrices are idealised. A real device needs the CNOT-and-rotation construction from the guide on chains.",
        ],
        p: [
          "To test a circuit-level implementation, build the unitary of your circuit on a small number of qubits, and compare it with trotter(A, B, t, r, order). They should agree to numerical precision. This habit catches bit-order and sign mistakes before they reach hardware.",
        ],
        callout: "Compare any circuit with the dense-matrix reference on three or four qubits before trusting it on a larger system.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Error against steps tab", href: "/hamiltonian-simulation-lab" },
      { label: "Learn: Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    ],
    faq: [
      { q: "Why eigendecomposition for the exponential?", a: "The matrices are Hermitian, so eigh gives real eigenvalues and an orthonormal basis, and the exponential follows from them directly and accurately." },
      { q: "Does this scale?", a: "No. The matrices have 2 to the power n rows, so the method works for roughly a dozen or so spins on a laptop and fails after that. That is the reason a quantum computer is wanted." },
      { q: "Why the operator 2-norm?", a: "It is the worst-case error over all input states, the standard measure in the theory of simulation." },
    ],
    related: ["trotter-formula-from-scratch", "how-trotter-error-scales", "simulating-ising-and-heisenberg-chains"],
  },
];
