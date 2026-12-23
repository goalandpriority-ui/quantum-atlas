import type { Algorithm } from "../algorithmTypes";

export const adiabaticQuantumComputationAlgorithm: Algorithm = {
  slug: "adiabatic-quantum-computation",
  name: "Adiabatic Quantum Computation",
  year: "2000",
  inventor: "Edward Farhi, Jeffrey Goldstone, Sam Gutmann, and Michael Sipser",
  category: "optimization",
  speedupType: "heuristic",
  difficulty: 4,
  summary: "A general-purpose model of quantum computation (closely related to quantum annealing) that encodes a problem's answer as the lowest-energy state of a carefully designed quantum system.",
  problem: "Solving general computational problems by slowly evolving a quantum system from an easy starting configuration toward one encoding the desired answer.",
  howItWorks: "Starts the system in an easily prepared low-energy state and gradually changes its governing equations so that, if done slowly enough, the system stays in its lowest-energy state — which is engineered to represent the problem's solution.",
  realWorldImpact: "Proven theoretically equivalent in computational power to standard gate-based quantum computing, and forms the theoretical basis for quantum annealing hardware like D-Wave's systems.",
  lastUpdated: "September 30, 2026",
  overview: [
    "Adiabatic quantum computation, or AQC, solves a problem by slowly changing a quantum system. The answer is encoded in the lowest-energy state, or ground state, of a Hamiltonian that describes the problem. The system starts in the easy-to-prepare ground state of a simple Hamiltonian and is slowly deformed into the problem Hamiltonian. The adiabatic theorem guarantees that if the change is slow enough, the system stays in its ground state and ends up in the answer.",
    "AQC is a full model of quantum computation. Aharonov, van Dam, Kempe, Landau, Lloyd, and Regev proved that it is polynomially equivalent to the standard circuit model. It is also the theoretical foundation of quantum annealing and the inspiration for QAOA.",
  ],
  history: [
    "The adiabatic theorem goes back to Max Born and Vladimir Fock in 1928. In 2000 Farhi, Goldstone, Gutmann, and Sipser proposed using it for computation in a paper called Quantum Computation by Adiabatic Evolution. In 2001 the same group, with Lapan and Preda, published numerical evidence in Science that the method could solve random instances of an NP-complete problem, exact cover, with up to 20 bits in a time that appeared to grow polynomially.",
    "Later work cooled that optimism. Van Dam, Mosca, and Vazirani showed in 2001 that some instances need exponential time because the energy gap becomes exponentially small, and Altshuler, Krovi, and Roland argued in 2010 that Anderson localization causes failure on random instances. In 2002 Roland and Cerf showed that adiabatic evolution can reproduce Grover's square-root speedup if the schedule is adapted to the gap. In 2004 and 2007 Aharonov and coauthors proved the equivalence to the circuit model, and Kempe, Kitaev, and Regev showed the required Hamiltonians can be 2-local or 3-local.",
  ],
  intuition: [
    "Think of a ball in a landscape. If you carefully carry it from one valley to the next on a slowly tilting tray, it stays at the bottom of the valley it started in. In quantum mechanics the analogue is a system in its ground state of a Hamiltonian H of s, where s goes from 0 to 1. If s changes slowly enough, the system remains in the instantaneous ground state.",
    "How slow is slow enough depends on the minimum energy gap between the ground state and the first excited state during the evolution. The required time scales as one over the square of the minimum gap. If the gap stays large, the computation is fast. If the gap becomes exponentially small, the time is exponential.",
    "The design problem is to choose a starting Hamiltonian whose ground state is easy to prepare, such as all qubits pointing along the x axis, and a final Hamiltonian whose ground state encodes the answer, such as an Ising energy over bit strings that equals the cost. The interpolation between them, called the schedule, can be linear or adapted to the gap.",
  ],
  steps: [
    "Encode the problem in a final Hamiltonian H sub P whose ground state is the solution, for example by assigning each bit string an energy equal to its cost.",
    "Choose an initial Hamiltonian H sub 0 with a known, easily prepared ground state, such as a uniform transverse field.",
    "Prepare the system in the ground state of H sub 0.",
    "Evolve under H of s equal to one minus s times H sub 0 plus s times H sub P, with s increasing from 0 to 1 over a total time T.",
    "Measure the final state in the computational basis. If T was long enough compared with the inverse square of the minimum gap, the result is the ground state with high probability.",
    "Verify the solution classically, and repeat or increase T if needed.",
  ],
  workedExample: [
    "For Grover search over N items with one marked item, take H sub 0 as the projector onto the uniform superposition and H sub P as the projector onto the marked item. With a linear schedule, the minimum gap is about one over the square root of N, so the required time is of order N, no better than classical search. If the schedule slows down only near the point of minimum gap, as Roland and Cerf showed, the time is of order the square root of N.",
    "For an optimization problem such as MaxCut on a small graph, the final Hamiltonian counts uncut edges. The adiabatic path leads the system from the equal superposition to the maximum cut, as long as the gap does not close too fast. For hard instances, the gap can shrink exponentially, which is the main obstacle to the method solving NP-hard problems quickly.",
  ],
  complexity: [
    { label: "Run time", value: "About one over the square of the minimum spectral gap, times a factor depending on how fast the Hamiltonian changes" },
    { label: "Grover search with adapted schedule", value: "O(square root of N), matching the circuit model" },
    { label: "Equivalence", value: "Polynomially equivalent to the quantum circuit model (Aharonov et al., 2007)" },
    { label: "Locality needed", value: "2-local Hamiltonians suffice for universality (with non-stoquastic terms)" },
    { label: "Main obstacle", value: "Exponentially small gaps for hard instances" },
  ],
  hardwareNeeds: [
    "Programmable Hamiltonians with controllable couplings, as in superconducting flux-qubit annealers.",
    "Long coherence relative to the evolution time, or error suppression techniques for AQC.",
    "For universality, non-stoquastic interactions, which current annealers do not implement.",
  ],
  applications: [
    "Optimization and sampling, implemented approximately by quantum annealers.",
    "Ground-state preparation for quantum chemistry and condensed matter, as in adiabatic state preparation.",
    "A theoretical framework for studying quantum phase transitions and gaps.",
    "Universal quantum computation in architectures where adiabatic control is natural.",
  ],
  limitations: [
    "The gap can close exponentially fast, making evolution times impractical.",
    "Calculating the gap is itself a hard problem, so the required time is hard to know in advance.",
    "Thermal and control noise excite the system out of the ground state in real devices.",
    "Only stoquastic Hamiltonians are available on current annealers, which may limit power.",
  ],
  misconceptions: [
    "AQC does not solve NP-hard problems efficiently in general. Hard instances have tiny gaps.",
    "Quantum annealing is not exactly the same as AQC. Annealers operate at finite temperature, with noise and finite times.",
    "It is not slower in principle than circuit-model computing. The two are polynomially equivalent.",
  ],
  howItCompares: [
    "Quantum annealing is the noisy, hardware version of the same idea.",
    "QAOA uses a few discrete steps with optimized angles instead of a slow ramp.",
    "Gate-model algorithms such as Shor's require different primitives but can be simulated by AQC with polynomial overhead.",
  ],
  whyItMatters: [
    "AQC provides a different way to think about quantum computation, in terms of energy landscapes and gaps instead of circuits. It connects computational complexity to physics, since the hardness of problems appears as the closing of an energy gap.",
    "It also underpins the entire quantum annealing industry, so understanding it is the key to judging what annealers can and cannot do.",
  ],
  faq: [
    { q: "What is adiabatic quantum computation?", a: "A model of computation in which the answer is the ground state of a Hamiltonian, and the system is slowly evolved from an easy Hamiltonian to the problem Hamiltonian." },
    { q: "What is the adiabatic theorem?", a: "A theorem stating that a system in an eigenstate stays in the instantaneous eigenstate if the Hamiltonian changes slowly compared with the energy gap." },
    { q: "Is AQC as powerful as a gate-based quantum computer?", a: "Yes, with polynomial overhead, as proven by Aharonov and coauthors in 2007, when the Hamiltonians are allowed to be non-stoquastic." },
    { q: "What limits AQC?", a: "The minimum energy gap along the path. If it closes exponentially, the required time is exponential." },
    { q: "How is it related to quantum annealing?", a: "Quantum annealing is a heuristic, hardware implementation of the same idea that works at finite temperature and with noise, without guaranteed adiabaticity." },
  ],
  related: [
    "quantum-annealing",
    "qaoa",
    "grovers-algorithm",
    "quantum-imaginary-time-evolution",
  ],
};
