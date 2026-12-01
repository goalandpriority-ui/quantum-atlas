import type { DeepProfile } from "../deepTypes";

export const qaoa: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What the original QAOA paper says",
      body: [
        "The Quantum Approximate Optimization Algorithm was introduced by Edward Farhi, Jeffrey Goldstone and Sam Gutmann in arXiv 1411.4028. The abstract describes a quantum algorithm that produces approximate solutions for combinatorial optimisation problems, depends on an integer p of at least 1, and improves in approximation quality as p increases. The circuit consists of gates whose locality is at most the locality of the objective function, and its depth grows linearly with p times, at worst, the number of constraints.",
        "In the paper's construction each of the p layers applies a cost unitary determined by the problem followed by a mixing unitary, giving 2p tunable angles in total. The state can be prepared by a circuit of depth at most mp + p, where m is the number of clauses or edges. With p fixed, the algorithm uses efficient classical preprocessing; if p grows with the input size, the authors propose a different strategy.",
      ],
    },
    {
      heading: "A concrete guarantee: MaxCut on 3-regular graphs",
      body: [
        "The paper analyses MaxCut on regular graphs. For p = 1 on 3-regular graphs, it states that the algorithm always finds a cut at least 0.6924 times the size of the optimal cut. That is a real, proven bound, and it is also a modest one: the authors themselves note that it is weaker than known classical algorithms for this problem. This is a useful correction to hype. The paper does not claim that QAOA beats classical optimisation. It shows that a shallow quantum circuit has a provable approximation guarantee and that quality improves as p grows.",
        "Whether larger p gives an advantage over the best classical solvers is a research question, and later work has studied both limits of low-depth QAOA and cases where it might help. This site does not state a settled answer because none exists.",
      ],
    },
    {
      heading: "How a QAOA run is organised",
      body: [
        "You encode the optimisation problem as a cost function over bit strings, build the cost and mixing operators, and choose p. The quantum computer prepares the state for a set of 2p angles and measures it many times, giving an estimate of the average cost. A classical optimiser then adjusts the angles, exactly as in VQE, and the loop repeats. At the end you sample the best state and keep the best bit string seen.",
        "The method is closely related to quantum annealing and adiabatic computation. QAOA can be thought of as a discretised, tunable version, where the continuous schedule is replaced by p alternating steps whose lengths are optimised rather than prescribed.",
      ],
      bullets: [
        "Problem: any cost function you can write as a sum of local terms (MaxCut, scheduling, portfolio selection and similar).",
        "Depth p: more layers give potentially better answers but deeper circuits, which noisy hardware handles poorly.",
        "Parameters: 2p angles tuned by a classical optimiser.",
        "Output: samples of bit strings, of which you keep the best, not a certified optimum.",
      ],
    },
    {
      heading: "Limitations to keep in mind",
      body: [
        "QAOA is a heuristic. It provides approximate solutions, and even the 0.6924 guarantee applies only to a specific graph family at p = 1. Hardware noise limits usable depth, optimising the angles can be hard, and mapping a real business problem to a clean cost function often adds qubits and constraints. Claims that QAOA will transform logistics or finance should be read as hopes about future hardware and algorithm improvements, not as demonstrated results.",
      ],
    },
  ],
  refs: [
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann)", note: "Opened. Source for the abstract, the depth statement and the 0.6924 MaxCut figure." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. Source for the hybrid quantum-classical loop pattern." },
  ],
};
