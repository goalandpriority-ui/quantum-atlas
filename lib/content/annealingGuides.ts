export const ANNEAL_REVIEWED = "December 2026";

export type ASection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "problems" | "success" | "sa" | "scaling";
};

export type AnnealGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ASection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "T. Kadowaki and H. Nishimori, “Quantum annealing in the transverse Ising model,” Physical Review E (1998)", note: "The paper usually credited with the modern form of quantum annealing for optimisation. Also listed in this site's research section.", href: "/research/kadowaki-nishimori-quantum-annealing-1998" },
  { label: "M. W. Johnson et al., “Quantum annealing with manufactured spins,” Nature (2011)", note: "Describes an early superconducting annealing processor. Also listed in this site's research section.", href: "/research/johnson-quantum-annealing-manufactured-spins-2011" },
  { label: "E. Farhi, J. Goldstone, S. Gutmann and M. Sipser, “Quantum computation by adiabatic evolution” (2000)", note: "Proposed adiabatic evolution as a model of computation and tied the running time to the minimum gap. Cited from memory." },
  { label: "T. Albash and D. A. Lidar, “Adiabatic quantum computation,” Reviews of Modern Physics (2018)", note: "A long review of the adiabatic model, its conditions and its relation to annealing hardware. Cited from memory." },
  { label: "D. Aharonov et al., “Adiabatic quantum computation is equivalent to standard quantum computation,” SIAM Journal on Computing (2007)", note: "Shows that adiabatic evolution with general (not only stoquastic) Hamiltonians is as powerful as the circuit model. Cited from memory." },
  { label: "T. F. Rønnow et al., “Defining and detecting quantum speedup,” Science (2014)", note: "Careful benchmarking of an annealer against classical solvers and the vocabulary of speedup that later work reuses. Cited from memory." },
  { label: "S. Bravyi, D. DiVincenzo, R. Oliveira and B. Terhal, “The complexity of stoquastic local Hamiltonian problems,” Quantum Information and Computation (2008)", note: "Complexity of Hamiltonians with non-positive off-diagonal elements. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm

X = np.array([[0.0, 1.0], [1.0, 0.0]])
Z = np.diag([1.0, -1.0])
I2 = np.eye(2)

def op(m, q, n):
    out = np.array([[1.0]])
    for k in range(n):
        out = np.kron(out, m if k == q else I2)
    return out

n = 5
edges = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
HB = -sum(op(X, q, n) for q in range(n))
HP = sum(op(Z, i, n) @ op(Z, j, n) for i, j in edges)
E = np.diag(HP)
ground = np.where(E < E.min() + 1e-9)[0]
print("lowest energy", E.min(), "with", len(ground), "states")

def success(T, steps=400):
    psi = np.ones(2 ** n, complex) / np.sqrt(2 ** n)
    for k in range(steps):
        s = (k + 0.5) / steps
        psi = expm(-1j * (T / steps) * ((1 - s) * HB + s * HP)) @ psi
    return float(np.sum(np.abs(psi[ground]) ** 2))

for T in (2, 10, 40):
    print(T, round(success(T), 6))

def gap(s):
    w = np.linalg.eigvalsh((1 - s) * HB + s * HP)
    return w[1] - w[0]
print("full-spectrum gap at s=0:", round(gap(0.0), 4), " s=0.5:", round(gap(0.5), 4))`;

export const guides: AnnealGuide[] = [
  {
    slug: "what-quantum-annealing-is",
    title: "What quantum annealing is",
    summary: "A way of looking for the lowest-energy configuration of a classical energy function by starting in an easy quantum state and changing the Hamiltonian slowly.",
    minutes: 8,
    sections: [
      {
        h: "The problem it is aimed at",
        p: [
          "Many optimisation problems can be written as the search for the configuration of binary variables that makes an energy function as small as possible. Each variable is a spin that points up or down, every pair of spins may interact with a coupling strength, and each spin may feel a local field. The energy of a configuration is the sum of those contributions. Finding the configuration of lowest energy is called finding the ground state, and for general couplings the problem is hard in the worst case, which is why people look for heuristics, including quantum ones.",
          "Quantum annealing is a heuristic of that kind. It does not try to be a general-purpose quantum computer. It takes one specific form of problem, an Ising energy, and tries to produce low-energy configurations by letting a quantum system evolve. In this lab the system is a handful of qubits that you can simulate exactly on your own computer, which lets you look at everything the real devices hide: the energy levels, the state at every moment and the exact probability of success.",
        ],
      },
      {
        h: "The Hamiltonian and the schedule",
        p: [
          "The lab uses the standard textbook form. A driver term, minus the sum of the X operators on every qubit, has the uniform superposition of all configurations as its unique ground state. A problem term, the Ising energy, is diagonal in the computational basis, so its ground state is the answer you want. The total Hamiltonian blends the two with a schedule parameter s that runs from 0 to 1.",
        ],
        formula: [
          "H(s) = −(1 − s) · Σ X_i  +  s · H_P",
          "H_P = Σ h_i Z_i + Σ J_ij Z_i Z_j",
          "s = t / T, from 0 to 1 over a total time T",
        ],
        callout: "This page uses units in which the transverse-field coefficient is 1 and ħ = 1, and a linear schedule. Real devices use their own calibrated schedules in physical units, and I do not model those.",
      },
      {
        h: "Why the start is easy and why the end is the answer",
        p: [
          "At s = 0 only the driver is present. The ground state of minus the sum of X operators is every qubit in the plus state, which is the equal superposition of all 2ⁿ configurations. You can prepare that state by cooling the qubits in a strong transverse field, so the start is simple and does not depend on the problem. At s = 1 only the problem term remains. If the system is in its ground state then, and you measure each qubit, you read out a lowest-energy configuration with certainty.",
          "In between, the two terms compete. The driver wants each spin in a superposition and the problem wants each spin pointing along the direction that lowers the energy. The transverse field is what lets the quantum state explore many configurations at once, and what allows a state to change from one configuration to another without climbing over an energy barrier the way a classical thermal search must. Whether that helps in practice is a question about the energy spectrum, which is the subject of the next guides.",
        ],
      },
      {
        h: "The adiabatic idea",
        p: [
          "The adiabatic theorem says that if you change a Hamiltonian slowly enough, a system that starts in the ground state stays in the instantaneous ground state, provided the ground state is separated from the rest of the spectrum by a gap at every moment. The condition on slowness involves the size of that gap and how fast the Hamiltonian changes. The consequence for annealing is that the total time T needed to keep the state in the ground state grows as the minimum gap along the sweep shrinks. A common rough statement, which I give as a rule of thumb and not as a theorem, is that T must be large compared with one over the square of the minimum gap, with extra factors that depend on matrix elements.",
          "You can see this in the lab's first two tabs. The Spectrum and gap tab draws the lowest energy levels as the schedule moves, and the Run the anneal tab shows the success probability for each total time. A problem with a small minimum gap needs a long time. A problem with a large gap succeeds quickly. The relationship is not an exact formula, and the measured table in the guide on the minimum gap shows how loosely it holds.",
        ],
      },
      {
        h: "Annealing, adiabatic computing and the lab",
        p: [
          "People use two names. Adiabatic quantum computation usually means the idealised model: a closed system, a fully controlled Hamiltonian, the guarantee of the adiabatic theorem and, for general Hamiltonians, computational power equal to the circuit model, as I recall from the literature. Quantum annealing usually means the practical version: a physical device whose qubits are coupled to a cold environment, with a limited set of terms, imperfect control and a finite run time, which in general is not guaranteed to follow the ground state. The lab simulates the idealised closed-system version. It tells you what a perfect annealer would do on tiny problems, and nothing about the noise, temperature or layout limits of any particular machine.",
          "That distinction matters when you read claims. Statements such as an annealer found a good solution to a large problem describe hardware behaviour and are judged by benchmarks against classical solvers. Statements about gaps and adiabatic times describe an idealised model. The two are related but they are not the same evidence.",
        ],
      },
      {
        h: "What you can do in the lab",
        list: [
          "Open the Spectrum and gap tab, choose the six-spin spin glass and drag the schedule position. Watch the two lowest levels approach and separate.",
          "Open Run the anneal and set T to 2, 10 and 40. The success probability climbs as the sweep slows.",
          "Compare the weighted five-cycle with the Ising chain that has local fields. The chain with fields is harder at the same size.",
        ],
        callout: "Everything here is exact simulation of a closed system. A real annealer is an open system, and a small simulated problem says nothing about how hardware performs on a thousand-variable problem.",
      },
    ],
    tryIt: [
      { label: "Lab: the Spectrum and gap tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab/the-minimum-gap" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
    ],
    faq: [
      { q: "Is quantum annealing the same as adiabatic quantum computing?", a: "They share the same equation but are used differently. Adiabatic quantum computing is the idealised closed-system model, with a guarantee when the sweep is slow enough. Quantum annealing is the practical heuristic, run on hardware that is an open system and does not carry that guarantee." },
      { q: "Does annealing find the exact optimum?", a: "In the closed-system model it does if the sweep is slow enough and the minimum gap is not zero. On a real device it produces low-energy samples with some probability, and you usually run it many times and keep the best." },
      { q: "Why a transverse field?", a: "Because its ground state is a simple, problem-independent superposition, and because it does not commute with the problem term, so it drives transitions between configurations." },
      { q: "What does s mean?", a: "It is the fraction of the way through the sweep. At s = 0 only the driver acts and at s = 1 only the problem term acts." },
      { q: "Is this a universal quantum computer?", a: "The Hamiltonian in this lab, with only X and ZZ terms and no sign problem, is a restricted form. Adiabatic computation with more general terms is universal, but the common annealing hardware does not implement those." },
    ],
    related: ["ising-and-max-cut-encoding", "the-minimum-gap", "real-hardware-noise-and-embedding"],
  },
  {
    slug: "ising-and-max-cut-encoding",
    title: "Ising energies and Max-Cut encoding",
    summary: "How a real problem becomes an energy function of spins, using Max-Cut on a small graph, and why degenerate answers change what success means.",
    minutes: 9,
    sections: [
      {
        h: "From a problem to an energy",
        p: [
          "An annealer only understands one language: an energy made of local fields and pairwise couplings between spins. To use it on a problem you first translate the problem into that language. The translation is called an embedding of the problem into the Ising form, and it is a classical step with its own cost and its own pitfalls. Some problems translate naturally. Max-Cut, in which you split the nodes of a graph into two groups to cut as many edge weights as possible, is the standard example because the energy is almost the problem itself.",
          "Take a graph with an edge between nodes i and j of weight w. Give each node a spin that is +1 for one group and −1 for the other. The edge is cut when the spins differ, and the product of the two spins is then −1. So if you set the energy to the sum of w times the product of spins over all edges, every cut edge lowers the energy and every uncut edge raises it. Minimising the energy then maximises the cut. The couplings in the lab's two Max-Cut presets are the edge weights, and there are no local fields.",
        ],
        formula: [
          "E(z) = Σ_edges w_ij · s_i · s_j,   s_i = +1 or −1",
          "cut weight = (W_total − E) / 2,   W_total = Σ w_ij",
        ],
      },
      {
        h: "A worked example on five nodes",
        p: [
          "The lab's first preset is a five-cycle with weights 1.0, 1.2, 0.9, 1.1 and 1.3 around the ring. An odd cycle cannot be cut perfectly: whichever way you colour the nodes alternately, at least one edge joins two nodes of the same colour. The best you can do is leave the lightest edge uncut. The total weight is 5.5 and the lightest edge is 0.9, so the best cut has weight 4.6 and the lowest energy is 0.9 − 4.6 = −3.7. The lab reports exactly that lowest energy, and the first excited energy sits at −3.5, a classical gap of 0.2, because leaving the next-lightest edge (1.0) uncut instead gives a cut of 4.5.",
          "That worked arithmetic is useful as a check on your own understanding. The energy of any configuration is the total weight minus twice the cut weight. If you ever see an annealer report an energy that does not match this relation for your graph, the problem was encoded wrongly, not solved wrongly.",
        ],
        callout: "The values above are this page's own arithmetic from the weights in the first preset. They agree with the exhaustive search that the lab runs over all 32 configurations.",
      },
      {
        h: "Ground states come in pairs, or more",
        p: [
          "Flipping every spin leaves a Max-Cut energy unchanged, because each product of two spins is unchanged. So every Max-Cut problem has at least two ground states, a colouring and its mirror image, and the Problem table lists two lowest-energy configurations for the weighted cycle for that reason. The same symmetry means the dynamics never reaches half of the Hilbert space. The starting state is even under the global flip, so evolution stays in the even sector, and the gap that matters is the gap inside that sector. The engine uses this fact, and it is why the gap scan for the field-free problems looks only at even states.",
          "Degeneracy can be worse than a pair. The unweighted five-cycle has ten ground states, because every choice of one uncut edge gives a lowest-energy configuration and each comes with its mirror. With ten acceptable answers the anneal finds one very quickly, and the lab's success table shows more than ninety percent already at T = 2. Success for a degenerate problem means the combined probability of all lowest-energy states, and the lab computes that.",
        ],
      },
      {
        h: "Local fields break the symmetry",
        p: [
          "When a spin has a local field the global flip no longer leaves the energy unchanged. The fifth preset is a five-spin chain with ferromagnetic couplings, which want neighbouring spins aligned, plus small local fields that pull each spin towards a preferred direction. Its single ground state is all spins down, and the first excited energy is 0.4 above. Because there is no flip symmetry the lab uses the plain gap on the full 32-dimensional space.",
          "This problem is deliberately awkward. Aligned couplings and small fields of mixed sign give frustrating competition between a coupling that wants one direction and a field that wants another. The success table shows it is the slowest of the five problems: even at T = 160 the success is about 90 percent, while the six-spin spin glass is above 99 percent by T = 20.",
        ],
      },
      {
        h: "QUBO form and variable choices",
        p: [
          "Many tools describe the same problem with binary variables x equal to 0 or 1 and an energy with products x_i x_j. This is called QUBO, for quadratic unconstrained binary optimisation. The two forms are equivalent through the change s = 1 − 2x, and a conversion shifts fields and couplings and adds a constant. A constant does not change which configuration is lowest, but a conversion that is done carelessly changes the scale of couplings relative to the transverse field, and on hardware the allowed range of couplings is limited, so scaling choices matter.",
          "Constraints are the other practical difficulty. A problem such as scheduling or assignment has rules that must hold, and the usual trick is to add a penalty term that raises the energy for forbidden configurations. The penalty must be large enough to outrank the objective but not so large that it swamps the objective once the couplings are scaled to hardware limits. I describe this at the level of principle and do not simulate a constrained problem in the lab.",
        ],
        list: [
          "Write the energy first and check by hand that lower energy really means better for your goal.",
          "Find all ground states of a small version by exhaustive search before trusting a larger run.",
          "Check the symmetry: if there are no local fields, a configuration and its mirror image always tie.",
          "Watch the scale of fields and couplings against the transverse field, because hardware has limited range.",
        ],
      },
      {
        h: "Reading the Problem table",
        table: "problems",
        p: [
          "The table lists the five problems of the lab. Look at the third column first, the number of classical lowest-energy states. Then compare the minimum gap with the time needed for 90 percent success. Notice that the unweighted five-cycle, which has ten ground states and a gap that touches zero by my definition, is nonetheless the fastest to succeed. The lesson is that a vanishing gap between the ground manifold and the rest is not always an obstacle when many states count as correct.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: choose the weighted five-cycle on the Spectrum and gap tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab/the-minimum-gap" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
    ],
    faq: [
      { q: "Why is Max-Cut a favourite example?", a: "Because the Ising energy is the problem written directly, with no penalty terms and no auxiliary variables, so what you simulate is what you mean." },
      { q: "What is the difference between Ising and QUBO?", a: "Ising uses spins of plus or minus one, QUBO uses bits of zero or one. They convert into each other with a change of variable and a constant shift." },
      { q: "Why are there always two answers for Max-Cut?", a: "Reversing every spin swaps the two groups and leaves every cut unchanged, so a colouring and its mirror have the same energy." },
      { q: "What does the lab count as success when several states tie?", a: "The total probability of all lowest-energy configurations." },
      { q: "Can I enter my own graph?", a: "Not in this version. The engine accepts any small problem, and the page shows how to build one in Python in the last guide." },
    ],
    related: ["what-quantum-annealing-is", "the-minimum-gap", "reproduce-the-annealing-lab-in-python"],
  },
  {
    slug: "the-minimum-gap",
    title: "The minimum gap",
    summary: "What the gap is, how the lab finds it, and how loosely the one-over-gap-squared rule predicts the time you actually need.",
    minutes: 9,
    sections: [
      {
        h: "Levels and avoided crossings",
        p: [
          "At every value of s the Hamiltonian has a set of energy levels, the eigenvalues of H(s). The gap is the difference between the lowest level and the next one. At s = 0 the gap is large, set by the cost of flipping one qubit out of the plus state, which is 2 in the lab's units for the full spectrum. For problems with no local fields the lab measures the gap inside the even sector, where the lowest excitation needs two flipped qubits, so the lab's gap at s = 0 is 4. At s = 1 the gap is the classical gap between the best and second-best configuration. Between those ends the gap can dip. The dip is usually an avoided crossing: two levels that would cross if the transverse field were absent are pushed apart by the coupling the field creates, and the closest approach is the minimum gap.",
          "A system sent through an avoided crossing too fast behaves like a system that jumps across the gap: part of its amplitude stays on the diabatic path and lands on the wrong configuration. A slow sweep follows the lower level. The probability of crossing wrongly in a simple two-level model is given by the Landau–Zener formula, in which the probability of a jump falls exponentially with the square of the gap divided by the sweep rate. That is where the one-over-gap-squared scale comes from, as I recall it. The lab's problems have many levels, so the two-level picture is only a guide.",
        ],
      },
      {
        h: "How the lab measures it",
        p: [
          "The engine builds the Hamiltonian matrix at 41 values of s, diagonalises it with a Jacobi eigenvalue routine and takes the smallest difference. For problems without local fields the matrix is first reduced to the sector that is even under flipping every spin, because that is the only sector the starting state can reach, and odd states that happen to lie lower would otherwise give a misleadingly small gap. For degenerate problems the gap is measured between the group of lowest-energy states, counted as half the classical ground states because of the pairing, and the next level.",
          "The grid has 41 points, so the reported minimum is the smallest value on the grid and can be slightly larger than the true minimum between grid points. I checked the gap of the Ising chain with fields against an independent NumPy calculation, and the minimum 0.130891 at s = 0.625 matched to six digits. I did not repeat that check for every preset.",
        ],
      },
      {
        h: "The rule of thumb, tested",
        table: "problems",
        p: [
          "The last two columns of the table compare the measured time to reach 90 percent success with one over the gap squared. If the rule were accurate the ratio would be a constant. It is not. For the weighted five-cycle the time is 67.3 against 28.5, a ratio of about 2.4. For the six-node graph it is 19.8 against 5.2, about 3.8. For the spin glass 8.8 against 1.4, about 6.3, and for the chain with fields 159.0 against 58.4, about 2.7. These ratios are this page's own arithmetic from the table.",
          "Two lessons follow. First, the rule gets the order right: the problems with smaller gaps need longer sweeps. Second, it gets the size wrong by a factor of a few, and the factor changes from problem to problem, because the real condition depends on the matrix element that couples the two levels, on the schedule and on how many other levels are nearby. Treat one over gap squared as a way to compare instances roughly, never as a prediction of a running time.",
        ],
      },
      {
        h: "Success against sweep time",
        table: "success",
        p: [
          "The success table shows the probability of a lowest-energy outcome for seven total times. The four problems with few ground states start between 18 and 28 percent at T = 2, which is well above the 3 percent that the uniform superposition would give for one or two answers among 32 or 64 configurations, so even a very fast sweep does some work. Then they separate. The six-spin glass passes 99 percent at T = 20, the six-node graph at about T = 40, the weighted cycle near T = 160 and the chain with fields never quite reaches 99 percent in the range shown.",
          "A flat region of slow improvement, as in the chain with fields, is the signature of a small gap met late in the sweep. The state follows the ground level up to the anticrossing and then loses weight there. More time reduces that loss gradually.",
        ],
      },
      {
        h: "Where the gap sits",
        p: [
          "The position of the minimum is informative too. For the six-spin glass it lies at s = 0.6, in the middle, and for the weighted five-cycle at 0.925, very near the end. A minimum near the end means that the state must resolve the final small energy differences between competing configurations, and the relevant gap is close to the classical gap of the problem, here 0.2 for the weighted cycle, with a slightly smaller value of 0.187 because the transverse field is not quite zero. A minimum in the middle reflects a competition between the driver and the problem term themselves.",
          "This matters for schedule design. If the minimum is known to sit at a particular place, you can slow the sweep there and speed it up elsewhere. Real devices offer such controls, called pauses and non-linear schedules, and I describe the idea but do not simulate it, because the lab uses a strictly linear sweep.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Reading one over gap squared as a time. It is only a scale and is off by a factor of several in this lab.",
          "Using the full-spectrum gap when the problem has a flip symmetry. The relevant gap is inside the even sector.",
          "Forgetting that finite-grid gap scans can miss a narrow dip. Increase the grid when a gap looks suspiciously flat.",
          "Assuming a bigger gap always means an easier problem for a real device. Noise and embedding also matter, and the lab does not model them.",
        ],
        callout: "The gaps and times here come from exact simulation of closed systems with at most six spins. They illustrate the idea. They are not evidence about large instances.",
      },
    ],
    tryIt: [
      { label: "Lab: Spectrum and gap, drag the schedule position", href: "/quantum-annealing-lab" },
      { label: "Lab: Run the anneal for the same problem", href: "/quantum-annealing-lab" },
      { label: "Guide: Scaling and hard instances", href: "/quantum-annealing-lab/scaling-and-hard-instances" },
    ],
    faq: [
      { q: "What is an avoided crossing?", a: "A place where two energy levels come close but do not touch because a coupling between them pushes them apart. The distance at closest approach is the gap there." },
      { q: "Does a zero gap mean the anneal fails?", a: "A true zero gap between the ground state and the next level in the same symmetry sector means the adiabatic guarantee fails. A zero gap between states that both count as correct answers, as with degenerate ground states, does not matter for success." },
      { q: "Why does the lab use an even sector?", a: "Without local fields the problem is symmetric under flipping all spins. The starting state is even and the Hamiltonian preserves that, so odd states are unreachable." },
      { q: "Why does a faster sweep not give a random answer?", a: "Even a very fast sweep leaves some weight on the ground state, and the lab's success at T = 2 is well above zero for every problem." },
      { q: "Can the gap be made larger?", a: "Only by changing the problem or the schedule. Rescaling the whole Hamiltonian rescales time but not the dimensionless difficulty." },
    ],
    related: ["what-quantum-annealing-is", "running-the-anneal-numerically", "scaling-and-hard-instances"],
  },
  {
    slug: "running-the-anneal-numerically",
    title: "Running the anneal numerically",
    summary: "How the engine integrates the Schrödinger equation with split steps, what it was checked against, and what its success probability means.",
    minutes: 9,
    sections: [
      {
        h: "What is being computed",
        p: [
          "The state of n qubits is a vector of 2ⁿ complex amplitudes. The Schrödinger equation says that the state changes under H(s(t)) with s = t divided by T. To simulate it you cannot simply exponentiate H once, because H changes in time. The standard approach, and the one used in the lab, is to cut the total time T into many small steps, treat H as constant within each step and apply the matrix exponential of minus i times H times the step length. As the step shrinks the result converges to the true evolution.",
          "The cost is the issue. The matrix is 2ⁿ by 2ⁿ, so for six spins it is 64 by 64 and for ten spins 1,024 by 1,024. Exponentiating a dense matrix at every step would be wasteful, so the lab uses the structure of H: it is the sum of a diagonal piece, the problem energy, and a sum of single-qubit X terms that all commute with each other.",
        ],
      },
      {
        h: "The split step",
        p: [
          "Each step of length dt applies, in this order, half of the diagonal phase, then the full X rotation on every qubit, then the other half of the diagonal phase. The diagonal phase multiplies the amplitude of basis state z by a phase determined by its energy, which costs one multiplication per amplitude. The X rotation on qubit q mixes each pair of amplitudes that differ only in bit q, and since the rotations on different qubits commute, applying them one after another is exact. The only approximation comes from the diagonal and X parts not commuting with each other. Placing half of the diagonal phase on each side makes the error per step shrink with the cube of the step length, which is what second order means here.",
        ],
        formula: [
          "step = D(dt/2) · Π_q R_x(q; (1 − s)·dt) · D(dt/2)",
          "D(τ): amplitude of z multiplied by exp(−i · s · τ · E_z)",
          "R_x(q; θ): amplitudes of the pair differing in bit q mix by exp(+iθ X)",
        ],
        callout: "Each step costs about n · 2ⁿ operations, and the whole run costs that times the number of steps. This is why exact simulation of annealing stops being practical beyond a few dozen qubits.",
      },
      {
        h: "What it was checked against",
        p: [
          "I compared the engine with an independent calculation in Python that builds the full dense Hamiltonian at each step and exponentiates it with SciPy's matrix exponential, using the same midpoint value of s. For the unweighted five-cycle at T = 2, 10 and 40 with 400 steps the two agree on the success probabilities 0.910915, 0.999529 and 0.999981 to within 10⁻⁶. For the five-spin chain with fields at the same three times and 1,600 steps the engine gave 0.179147, 0.408025 and 0.565395 against 0.179147, 0.408027 and 0.565437 from SciPy. The small difference at T = 40 is of order 4 × 10⁻⁵ and is the split-step error at that step count.",
          "I also checked convergence by changing the number of steps. For the unweighted cycle at T = 10 the success probability was 0.99953782 with 100 steps, 0.99952854 with 400 and 0.99952796 with 1,600, which converges at the expected quadratic rate. These checks cover the unweighted cycle and the field chain. The other presets use the same code with different numbers and I did not run separate independent checks on them.",
        ],
      },
      {
        h: "Step counts used by the lab",
        p: [
          "The lab uses 25 steps per unit of time, with a floor of 300 and a ceiling of 3,000. At T = 160 that is 3,000 steps, a step of about 0.05. The step needed for a given accuracy depends on the largest energy scale in H, roughly the coupling size times the number of terms, not only on T. The weights in the presets are of order one and the problems are small, so this setting kept the success probability within about 10⁻⁴ of the converged value in the checks above. For a problem with large couplings or many spins you would need smaller steps, and you should repeat the convergence test rather than trust the default.",
        ],
        list: [
          "Halve the step length and see how much the success probability changes.",
          "Check that the total probability stays one. The split step is unitary, so it should, up to rounding error.",
          "Compare with a dense matrix exponential on a small case before trusting a faster method.",
        ],
      },
      {
        h: "What success means",
        p: [
          "At the end of the run the probability of each basis state is the squared magnitude of its amplitude. The lab sums these probabilities over all configurations that attain the lowest energy and calls the total the success probability. That is the chance that one measurement returns a correct answer. On hardware you would repeat the run many times, so the quantity that determines how many runs you need is this probability. If it is 0.3, about three runs suffice to see an answer; if it is 0.001, you need about a thousand.",
          "The Run the anneal tab also draws the population on the correct states along the sweep. For the six-node graph at T = 20 it is 4 percent at s = 0.1, 29 percent at s = 0.5 and 90 percent at the end; for the field chain it ends near 48 percent. It is small early and rises late, because the uniform superposition has only a few correct states out of 2ⁿ and the competition between the two terms only begins to favour them when s is large enough. A population curve that rises early and then falls is a sign of leakage out of the ground state through a gap that was crossed too fast.",
        ],
      },
      {
        h: "Limits of this simulation",
        list: [
          "It is a closed system. Real annealers exchange energy with a bath and relax, which can help or hurt.",
          "It uses a linear schedule with a fixed transverse-field strength. Hardware schedules are tabulated curves.",
          "It uses the exact problem Hamiltonian with no control error. Real devices realise couplings and fields with noise and limited precision.",
          "It handles up to about ten spins comfortably in the browser, and the gap scan limits the lab to six.",
        ],
        callout: "What you learn here transfers to ideas about gaps and sweep times. It does not transfer to claims about any commercial annealer's speed or accuracy.",
      },
    ],
    tryIt: [
      { label: "Lab: Run the anneal, change T and watch the population curve", href: "/quantum-annealing-lab" },
      { label: "Guide: Reproduce the lab in Python", href: "/quantum-annealing-lab/reproduce-the-annealing-lab-in-python" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab/the-minimum-gap" },
    ],
    faq: [
      { q: "Why not just diagonalise H once?", a: "H changes with time, so the eigenvectors change too. You need the time-ordered evolution, which the step method approximates." },
      { q: "Is the split step exact?", a: "No. It is second order, so the error falls with the cube of the step length per step and with the square overall." },
      { q: "How large a problem can the engine handle?", a: "About ten spins in a browser at reasonable speed. The memory and time grow as 2ⁿ." },
      { q: "Why do I get a different success probability from a hardware run?", a: "The hardware is an open system with noise, a different schedule and limited control, and the lab is none of those." },
      { q: "What would a fully quantum simulation look like?", a: "A circuit implementing the same evolution, by Trotter steps on a gate-based machine. That is a different cost model and is covered in the Hamiltonian simulation lab." },
    ],
    related: ["the-minimum-gap", "reproduce-the-annealing-lab-in-python", "simulated-annealing-and-fair-comparison"],
  },
  {
    slug: "simulated-annealing-and-fair-comparison",
    title: "Simulated annealing and fair comparison",
    summary: "The classical algorithm that annealers are measured against, what the lab's comparison does and does not show, and the checklist for a fair benchmark.",
    minutes: 9,
    sections: [
      {
        h: "What simulated annealing does",
        p: [
          "Simulated annealing is a classical heuristic for the same Ising energy. Start with a random configuration. Repeatedly pick a spin, compute the change in energy if you flip it, and accept the flip if the energy goes down, or with probability e raised to minus the inverse temperature times the energy increase if it goes up. At high temperature almost every flip is accepted and the search wanders freely. As the temperature is lowered, uphill moves become rare and the configuration settles into a low-energy state. Because uphill moves are possible early on, the search can leave a local minimum, which a purely greedy search cannot.",
          "The lab's version uses single-spin Metropolis moves and a linear ramp in the inverse temperature from 0.2 divided by the average coupling magnitude to 6 divided by it, with one sweep meaning one attempted flip per spin on average. I wrote it for this page. I tested that it behaves sensibly on the problems shown, but I did not check it against another implementation, and the temperature range is not tuned for any single instance.",
        ],
      },
      {
        h: "The lab's comparison",
        table: "sa",
        p: [
          "The table shows the fraction of 400 runs that finish in a lowest-energy configuration, for several run lengths. On the six-spin glass the fraction passes 95 percent at 100 sweeps and reaches 99 percent at 500. On the weighted six-node graph it reaches about 90 percent at 500 sweeps. On the weighted five-cycle it saturates around 65 percent, and on the chain with fields it reaches 58 percent at 500 sweeps. For the degenerate unweighted cycle it is perfect from five sweeps.",
          "Put that next to the exact closed-system anneal in the success table. The quantum column reaches 99 percent for the glass at T = 20, 99 percent for the graph at T = 40, 99 percent for the weighted cycle at T = 160 and 90 percent for the chain with fields at T = 160. Does that mean the quantum method wins on these problems? It does not, and I want to be specific about why. The two columns count different things. A sweep of simulated annealing is a certain number of classical operations. A unit of anneal time is a unit of dimensionless evolution time in an idealised model, and the cost of making that evolution happen on a real device is not captured. And my simulated annealing schedule is untuned, which may handicap it, especially on the weighted cycle and the field chain, where its success stalls below 100 percent.",
        ],
        callout: "The lab shows what the two procedures do on six spins. It does not show that either is faster. Six-spin problems can be solved exactly by trying all 64 configurations.",
      },
      {
        h: "Why saturating below 100 percent happens",
        p: [
          "A simulated-annealing run that ends in a wrong configuration has frozen into a local minimum. With a fixed ramp, runs that fall into the wrong basin early cannot recover once the temperature is low, so more sweeps with the same ramp do not push the success to one. The usual remedies are restarting many times, which multiplies the success by independent chances, or slowing the ramp near the temperature where the system freezes. The lab's saturation near 65 percent for the weighted cycle is the signature of that freezing, and for that problem repeated restarts would quickly give a correct answer with high probability.",
          "This is the right comparison for hardware as well: not one run against one run, but the total time to find a correct answer with a stated probability, counting restarts. Researchers call it time to solution, and it needs a fair choice of parameters for both sides.",
        ],
      },
      {
        h: "A checklist for a fair benchmark",
        list: [
          "Define success the same way for both methods, such as reaching the best known energy, and report it with a confidence interval.",
          "Count time honestly, including the pre-processing, the embedding, the programming of the device and the readout, as well as the sampling.",
          "Tune each method, the classical one included, by instance or by class, and report how much tuning it took.",
          "Use many instances from a stated family, because single instances are easy to cherry-pick.",
          "Compare against the best classical solver for that problem family, not only against a generic one. For some families, a specialised exact or heuristic solver is far better than simulated annealing.",
          "Compare at problem sizes where the difference could grow. A gap that shrinks with size means nothing at six spins.",
        ],
      },
      {
        h: "What the published record says, as I recall it",
        p: [
          "Careful benchmarking studies of annealing hardware on random Ising problems, including the Rønnow et al. paper listed in the references, as I recall, found no clear evidence of a scaling advantage over the best classical solvers on the families they tested, while noting limitations of the tested sizes and of the hardware. Later work, including results published for newer machines, claimed advantages on particular tasks, some of them quantum-simulation tasks rather than optimisation, and groups working on classical simulation have responded with methods that reproduce some of the results. I have not rechecked the current state of that exchange, and I do not give a verdict. The site's hype-cycle and future pages track the claims, and you should read the primary sources.",
        ],
        callout: "A pattern in this field: a new quantum result is announced, classical researchers find a better classical method, and the quantum side responds with a harder instance. A fair benchmark is a moving target, so look at the date of any claim.",
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing a tuned quantum method with an untuned classical one, or the reverse.",
          "Quoting a speedup from a single instance or a single problem size.",
          "Counting only the annealing time and leaving out the embedding and the many repeated samples.",
          "Treating better energy samples as proof of quantum behaviour. Classical thermal dynamics can do that too.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Versus simulated annealing tab", href: "/quantum-annealing-lab" },
      { label: "Hype cycle: quantum annealing", href: "/hype-cycle/quantum-annealing" },
      { label: "Future: quantum annealing", href: "/future/quantum-annealing-future" },
    ],
    faq: [
      { q: "Is the lab's simulated annealing a strong baseline?", a: "No. It is a simple fixed ramp, written to show the idea. Strong classical baselines tune the schedule and often use better moves." },
      { q: "Why is the quantum anneal not simply faster here?", a: "The comparison counts different things, and both tasks are trivial at six spins. No speed claim is supported by this lab." },
      { q: "What is time to solution?", a: "The total time for repeated runs to find a correct answer with a stated probability, usually 99 percent, which accounts for single-run success rates." },
      { q: "Can classical thermal annealing mimic tunnelling?", a: "Thermal hopping and quantum tunnelling can give similar behaviour on some landscapes, which is why benchmarks use families where the barriers are tall and thin, as I recall." },
      { q: "Where should I look for current claims?", a: "In the primary papers, the hype-cycle page of this site for the claims it tracks, and any later classical-simulation responses to them." },
    ],
    related: ["real-hardware-noise-and-embedding", "scaling-and-hard-instances", "running-the-anneal-numerically"],
  },
  {
    slug: "real-hardware-noise-and-embedding",
    title: "Real hardware: noise, temperature and embedding",
    summary: "What separates the clean model in this lab from a physical annealing machine, and what to ask before believing a result from one.",
    minutes: 9,
    sections: [
      {
        h: "An open system, not a closed one",
        p: [
          "The lab evolves a closed system. A real annealer is a collection of superconducting circuits cooled to tens of millikelvin, as I recall, and coupled, however weakly, to a thermal environment. Three effects follow. Thermal excitation can lift the system out of the ground state during the sweep. Relaxation can bring it back down towards the ground state, which may help. And decoherence, the loss of quantum phase relations, may shorten the stretch in which the system is quantum coherent. Experimenters study how much the machine behaves coherently, and the answer, as I recall, depends on the device, the problem and the part of the sweep.",
          "A consequence is that the adiabatic theorem, which is a statement about closed systems, does not apply directly. The relevant picture is closer to thermal annealing with quantum fluctuations added, and the final distribution of outcomes may be closer to a thermal distribution than to the ground state. That makes hardware annealers useful as samplers of low-energy states, a use that does not require staying in the exact ground state.",
        ],
      },
      {
        h: "Limited connectivity and embedding",
        p: [
          "Real chips connect each qubit to only some of the others. A problem that needs interactions between spins that are not wired together cannot be programmed directly. The remedy is minor embedding: represent one logical spin by a chain of several physical qubits that are strongly coupled together so they act as one. A fully connected problem of n variables may need chains whose length grows with n, so the number of logical variables that fit is much smaller than the number of physical qubits.",
          "Chains cost twice. They consume qubits, and they can break: if the qubits in a chain end up pointing in different directions, the logical value is ambiguous, and post-processing must repair it. The strength of the coupling that holds a chain together competes with the problem couplings for the limited range available, so a stronger chain compresses the useful problem energies into a smaller part of the range. The lab has no embedding step, because it simulates logical spins directly, and a real run would add this layer.",
        ],
        list: [
          "Logical variables available are far fewer than physical qubits for dense problems.",
          "Chain strength is a tuning parameter that affects the answer.",
          "Chain breaks need a repair rule, and the choice changes the reported energies.",
        ],
      },
      {
        h: "Precision and control errors",
        p: [
          "The couplings and fields on a chip are set by analogue controls with finite resolution and some noise, so the Hamiltonian the machine runs differs a little from the one you asked for. For problems where the best and second-best configuration differ by a tiny energy, such as the near-tie instances among the random spin glasses in the scaling table, a small control error can swap which configuration is lowest. The machine then solves a slightly different problem exactly. This is why a hardware answer is checked against the original energy, and why low-precision problems are easier to run than ones that depend on fine energy differences.",
          "The lab's near-tie cases make the point. Among the twelve random four-spin instances in the scaling table, the one with the smallest gap, 0.010, has a gap between its two best configurations of 0.053 at the end of the sweep. A control error of a few percent of the coupling scale could change the ordering.",
        ],
      },
      {
        h: "Schedules, pauses and the time axis",
        p: [
          "Hardware anneals last microseconds to milliseconds, as I recall, with a schedule that is a pair of tabulated curves, one for the transverse field and one for the problem term, in physical units. Users can often change the total anneal time, insert a pause at some point, or run the sweep in reverse from a classical state, which is used to refine a candidate solution. These controls correspond to the schedule shaping mentioned in the guide on the minimum gap. The lab's linear sweep with a fixed transverse-field strength is the simplest member of that family.",
        ],
        callout: "Time in this lab is dimensionless. A T of 40 is not 40 of any physical unit, and converting it needs the actual energy scale of a device. I give no such conversion.",
      },
      {
        h: "What to ask when a result is reported",
        list: [
          "Was the problem embedded, and how long were the chains? How many chains broke, and how were they repaired?",
          "What were the chain strength and the coupling range, and how was precision handled?",
          "How many samples were drawn, and what is the success rate per sample on the ground-state energy?",
          "What classical solver was the comparison, how was it tuned, and how much time did it get?",
          "Does the claim concern optimisation, sampling or simulating a physical system? Those are three different tasks with three different standards.",
        ],
      },
      {
        h: "Where to read about specific machines",
        p: [
          "This site has a hardware page for D-Wave's Advantage2 system. I do not repeat its specification here, because hardware figures change and the dedicated page is the place to keep them current. If you compare the numbers there with this guide, remember that a machine's qubit count and its useful problem size are different numbers, for the reasons above.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Equating the number of physical qubits with the number of problem variables.",
          "Assuming a hardware result shows ground-state dynamics because the lab does at six spins.",
          "Ignoring embedding when comparing with a classical solver that has no such cost.",
          "Reading a low energy from hardware as proof of a quantum effect without a test that rules out classical thermal explanations.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: D-Wave Advantage2", href: "/hardware/dwave-advantage2" },
      { label: "Algorithm page: quantum annealing", href: "/algorithms/quantum-annealing" },
      { label: "Guide: Simulated annealing and fair comparison", href: "/quantum-annealing-lab/simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Does hardware stay in the ground state?", a: "Not in general. It is an open system, so thermal effects play a role, and its final samples may follow something closer to a thermal distribution." },
      { q: "What is minor embedding?", a: "Representing one logical spin by a chain of strongly coupled physical qubits so that a problem whose connections do not match the chip's wiring can still be programmed." },
      { q: "Why do chains break?", a: "The problem couplings pull qubits in a chain in different directions, and if the holding coupling is not strong enough, they disagree." },
      { q: "Can this lab predict a machine's performance?", a: "No. It has no noise, no temperature, no embedding and uses dimensionless time." },
      { q: "Is more qubits always better?", a: "Not by itself. Connectivity, precision, coherence and the quality of the schedule decide how large a problem is useful." },
    ],
    related: ["simulated-annealing-and-fair-comparison", "scaling-and-hard-instances", "what-quantum-annealing-is"],
  },
  {
    slug: "scaling-and-hard-instances",
    title: "Scaling, hard instances and stoquastic limits",
    summary: "What the gap statistics of random problems show at three to five spins, why no scaling law can be read from them, and what is known and unknown at large sizes.",
    minutes: 9,
    sections: [
      {
        h: "The question that matters",
        p: [
          "Whether quantum annealing is worth the trouble for large problems depends on how the required time grows with the number of variables. If the minimum gap closes only polynomially with size, the time is polynomial. If it closes exponentially, then the time is exponential and the method offers at most a smaller exponent than the classical alternatives. Which of those happens depends on the problem family, and in general it is unknown for the problems people care about.",
          "A tool that simulates exactly can only reach about six to ten spins in a browser, so it cannot answer the question. What it can do is show how much instance-to-instance variation there is at small sizes, which is a warning against any claim based on averages over a few problems.",
        ],
      },
      {
        h: "Random problems at three to five spins",
        table: "scaling",
        p: [
          "For each size the lab draws twelve spin glasses with Gaussian couplings and fields from fixed seeds. The table gives the smallest, median and largest minimum gap, and the time needed to reach 90 percent success. At three spins the minimum gaps run from 0.044 to 1.032 with a median of 0.549. At four they run from 0.010 to 0.869 with a median of 0.324, and at five from 0.067 to 0.868 with a median of 0.349. In each size two of the twelve instances did not reach 90 percent within a total time of 320, and the median time to 90 percent among those that did is 15.2, 27.6 and 43.1.",
          "Look at what can and cannot be read from this. The largest gap falls from 1.03 to 0.87 and then stays there, the median gap drops from three to four spins and then stays flat, and the smallest gap is set by whichever instance happened to have two nearly tied configurations. The median time grows, from 15 to 28 to 43, about 14 per extra spin, but three points from twelve instances each cannot distinguish a line from an exponential, and I do not draw a conclusion.",
        ],
        callout: "Numbers in the table are this page's own computation with fixed seeds. They illustrate spread. They are not an estimate of how annealing scales.",
      },
      {
        h: "What makes the hard instances hard here",
        p: [
          "I looked at the six instances that failed to reach 90 percent by T = 320. Their minimum gaps are 0.044 and 0.055 at three spins, 0.102 and 0.010 at four, and 0.067 and 0.090 at five. Each minimum sits late in the sweep, at s between 0.78 and 1.00, and each is at or below the classical gap between the two best configurations, which for these six is 0.078, 0.093, 0.102, 0.053, 0.067 and 0.095. In other words these instances are hard because two configurations have almost the same energy. Telling them apart requires resolving a small energy difference, which takes a long time, and in a physical machine it would be blurred by control errors. That is a different kind of difficulty from the avoided crossings in the middle of the sweep that the literature on exponentially small gaps discusses.",
          "The instances with minima in the middle of the sweep, around s = 0.4 to 0.65, are the ones where the driver and the problem term compete. In this small sample they have gaps from 0.14 up to about 0.95, and all of them reached 90 percent. Whether such middle crossings close exponentially at large size for any family is the real question, and it cannot be seen here.",
        ],
      },
      {
        h: "What the literature says, as I recall",
        p: [
          "Several results are known from theory. Constructed families exist for which adiabatic evolution with a linear schedule needs exponential time because of a small gap, and others for which a modified schedule avoids the problem. For random hard optimisation problems, studies using quantum Monte Carlo, as I recall, found that first-order-like transitions with exponentially small gaps can appear in some random families, which would limit the benefit of simple annealing. On the positive side, the general adiabatic model with more complex Hamiltonians is as powerful as the circuit model, a result cited in the references. I cannot give the precise statements and conditions from memory, and you should read the review by Albash and Lidar for them.",
        ],
      },
      {
        h: "Stoquastic Hamiltonians",
        p: [
          "All off-diagonal elements of the lab's Hamiltonian, in the computational basis, are zero or negative, because the driver term is minus the sum of X operators. Hamiltonians with this property are called stoquastic. A mathematical result, the Perron–Frobenius theorem, then guarantees that the ground state can be chosen with all amplitudes non-negative. I checked that on the lab's problems: the lowest eigenvector of the six-spin glass, the field chain and the weighted cycle had every amplitude positive at s = 0.2, 0.5 and 0.8, with the smallest being about 4 × 10⁻⁴ in the worst case.",
          "Why does it matter? With no sign problem, many classical simulation methods that sample configurations, quantum Monte Carlo methods in particular, can often approximate ground-state properties efficiently, though not always. That does not mean stoquastic annealing is classically easy in general, and I recall that the complexity of such problems is subtle, as in the Bravyi et al. paper in the references. It does mean that claims of quantum advantage for stoquastic annealing have to be tested against these classical methods. Non-stoquastic terms, which commercial annealers mostly do not implement, remove the guarantee and are a topic of research.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Extrapolating from three sizes. The table has three points and large scatter.",
          "Averaging gaps over instances. The mean is dominated by a few near-degenerate cases, so quote the spread.",
          "Assuming small gaps always come from avoided crossings in the middle. Here near-ties late in the sweep explain every instance that failed.",
          "Treating stoquastic as meaning classically easy, or non-stoquastic as meaning advantage. Neither implication is established.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Gap scaling tab", href: "/quantum-annealing-lab" },
      { label: "Guide: The minimum gap", href: "/quantum-annealing-lab/the-minimum-gap" },
      { label: "Hype cycle: quantum annealing", href: "/hype-cycle/quantum-annealing" },
    ],
    faq: [
      { q: "Does the table prove that annealing scales badly?", a: "No. Three sizes, twelve instances each and sizes this small cannot show a scaling law." },
      { q: "Why did two instances in each size not reach 90 percent?", a: "All six failing instances have two nearly tied best configurations, with a classical gap between 0.053 and 0.102, so resolving them needs a very long sweep." },
      { q: "What does stoquastic mean?", a: "A Hamiltonian whose off-diagonal elements in a chosen basis are all zero or negative. Its ground state can be taken with non-negative amplitudes." },
      { q: "Why is stoquastic relevant for advantage claims?", a: "Because classical methods with no sign problem may simulate such systems well, so a claimed advantage must be checked against them." },
      { q: "Where can I read the real theory?", a: "The Albash and Lidar review and the papers in the reference list, which I cite from memory and which you should check." },
    ],
    related: ["the-minimum-gap", "real-hardware-noise-and-embedding", "simulated-annealing-and-fair-comparison"],
  },
  {
    slug: "reproduce-the-annealing-lab-in-python",
    title: "Reproduce the lab in Python",
    summary: "A short NumPy and SciPy script that rebuilds the five-cycle anneal from scratch, with the output I got, and ideas for extending it.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script builds the Hamiltonian of the unweighted five-cycle as full 32 by 32 matrices using Kronecker products, defines the driver as minus the sum of X operators and the problem as the sum of ZZ products over the five edges, and then steps through the sweep. At each step it uses the schedule value at the middle of the step, builds the instantaneous Hamiltonian and applies its exact matrix exponential from SciPy. That is a different and slower method than the split step in the lab's engine, which is why it is a useful independent check.",
          "It prints the lowest classical energy with the number of states that reach it, the success probability for three total times, and the full-spectrum gap at two values of the schedule.",
        ],
        code: DEMO,
      },
      {
        h: "The output I got",
        p: [
          "Running the script as written, the output was: the lowest energy −3 with 10 states; success probabilities 0.910915 for T = 2, 0.999529 for T = 10 and 0.999981 for T = 40; and a full-spectrum gap of 2.0 at s = 0 and 0.4596 at s = 0.5. The three success probabilities are the same as the lab's success table row for the unweighted five-cycle, rounded to a tenth of a percent: 91.1, 100.0 and 100.0.",
          "Two comments on reading the output. First, the lowest energy of −3 with ten states is the degeneracy discussed in the guide on encoding: five choices of the single uncut edge, each with a mirror image. Second, the gap printed here is the plain gap between the two lowest eigenvalues of the full matrix. For this problem the lowest levels become degenerate at s = 1, which is why the lab uses a sector-aware definition for the gap scan and why the plain gap is not shown at the end of the sweep in the script.",
        ],
      },
      {
        h: "Extending it step by step",
        list: [
          "Change the edge list and weights to the weighted five-cycle of the lab, 1.0, 1.2, 0.9, 1.1, 1.3, and check that the lowest energy is −3.7 with two states.",
          "Add local fields by adding terms h_i times the Z operator on qubit i to the problem, and test the chain with fields from the lab.",
          "Replace the matrix exponential with the split step and compare the speed and the accuracy as the step count changes.",
          "Scan s from 0 to 1 and print the lowest two eigenvalues to find the gap, restricting to even states when there are no fields.",
          "Write a simple Metropolis simulated annealing loop and compare its success fraction with the exact anneal.",
          "Add a non-linear schedule, for example slowing near the minimum gap, and see how much shorter a total time reaches 90 percent.",
        ],
      },
      {
        h: "Pitfalls when you reproduce it",
        p: [
          "The most common error is the sign convention. The lab writes the driver as minus X, so its ground state is the plus state. If you use plus X, the starting state you should use is the minus state, not the plus state, and the algorithm silently starts from a highest-energy state of the driver. A second pitfall is the qubit ordering in the Kronecker product, which only matters if you compare individual basis states with the lab: the lab's first qubit is the leftmost bit of the printed string. A third is using too few steps. A total time of 40 with 40 steps is far too coarse, and the success probabilities will be wrong in the second or third digit.",
        ],
        callout: "The script matches the lab's engine within 10⁻⁶ for the unweighted five-cycle. It is a check of the code, not of any real device.",
      },
      {
        h: "Where to go from here",
        p: [
          "Gate-based simulation of the same evolution by Trotter steps is covered in the Hamiltonian simulation lab. A variational cousin of annealing, which replaces the continuous schedule with a short sequence of alternating layers, appears in the literature as the quantum approximate optimisation algorithm. For real-hardware questions, read the guide on embedding and noise before drawing any conclusion from a small simulation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Run the anneal tab", href: "/quantum-annealing-lab" },
      { label: "Guide: Running the anneal numerically", href: "/quantum-annealing-lab/running-the-anneal-numerically" },
      { label: "Guide: Ising energies and Max-Cut encoding", href: "/quantum-annealing-lab/ising-and-max-cut-encoding" },
    ],
    faq: [
      { q: "Why does the script need SciPy?", a: "For the matrix exponential. The lab's own engine avoids it by splitting the evolution, which scales better." },
      { q: "Can I run it for ten spins?", a: "Yes, but the dense matrices are 1,024 by 1,024 and each step needs an exponential, so it will be slow. Use the split step for larger sizes." },
      { q: "Why is the script's energy an integer?", a: "All five weights are 1, so each energy is a whole number." },
      { q: "Do I need a quantum computing library?", a: "No. It is ordinary linear algebra." },
      { q: "What else could go wrong?", a: "Using a wrong sign in the driver or too few steps. Check convergence by doubling the step count." },
    ],
    related: ["running-the-anneal-numerically", "ising-and-max-cut-encoding", "simulated-annealing-and-fair-comparison"],
  },
];
