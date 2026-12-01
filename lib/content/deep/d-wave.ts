import type { DeepProfile } from "../deepTypes";

export const dWave: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Annealing versus gate-model computing",
      body: [
        "D-Wave builds quantum annealers, which are a different kind of machine from the gate-based computers built by IBM, Google or IonQ. A gate-model computer runs a sequence of discrete operations on qubits, which in principle can implement any quantum algorithm. An annealer starts qubits in a simple state and slowly changes the physical system so that it settles into a low-energy configuration that encodes the answer to an optimisation problem, or evolves in a way that simulates a magnetic material.",
        "The consequence is a trade-off. Annealers are far easier to scale to thousands of qubits, which is why D-Wave's machines have had thousands of qubits for years. But they are special-purpose: they cannot run Shor's algorithm or Grover's algorithm, and the evidence that they beat classical optimisation solvers on practical problems has been mixed. This is why the most important question about D-Wave is not how many qubits it has, but what problem it is solving and what the best classical competitor does on the same problem.",
      ],
    },
    {
      heading: "The 2025 'beyond classical' claim",
      body: [
        "D-Wave's page on the result describes a paper published in Science titled 'Beyond-Classical Computation in Quantum Simulation'. The paper used a D-Wave Advantage2 prototype to simulate quantum dynamics in programmable spin glasses across several lattices and evolution times, and to compute several properties of them. D-Wave describes the task as a computationally hard magnetic-materials simulation problem with known applications in business and science.",
        "D-Wave's headline comparison is that the same problem would take a classical supercomputer nearly one million years and more than the world's annual electricity consumption, while the annealer solves it in minutes. The company's chief scientist cites more than 100,000 GPU hours of simulation on two of the world's fastest supercomputers, and the classical runs used the Frontier supercomputer at Oak Ridge National Laboratory. D-Wave's page does not show the calculation behind the one-million-year figure.",
        "Notice the careful wording in the claim. It is about simulating a quantum system, which is a natural fit for a quantum device, and not about solving a business optimisation problem faster. That distinction matters because the phrase 'useful real-world problem' in the company's headline refers to the physical relevance of magnetic-materials simulation rather than to a commercial optimisation workload.",
      ],
    },
    {
      heading: "The challenges from classical-simulation groups",
      body: [
        "HPCwire reported at the time that two groups posted papers on the arXiv preprint server in the same week, arguing that classical methods could match the D-Wave results. One, attributed in the article to the Flatiron Institute, used tensor networks evolved with belief propagation and argued that classical simulation remains viable in two and three dimensions. The other, attributed to EPFL, used a time-dependent variational Monte Carlo method and reported simulating up to 128 spins on a three-dimensional diamond lattice with correlation errors below 7 percent. The article itself notes that the pairing of titles to institutions was somewhat inconsistent, so check the preprints directly before citing them.",
        "D-Wave's response at the press conference, as reported, was that the challengers simulated only a small subset of its experiments: the Flatiron work covered cubic and diamond lattices up to 20 nanoseconds with up to 54 qubits and only two-body correlations, nothing on biclique lattices, and the EPFL work covered only diamond lattices up to 7 nanoseconds. D-Wave scientist Andrew King's summary was that you need to simulate the hard cases, not only the easy ones. HPCwire notes the two sides also gave different classical-cost figures: the press release said nearly a million years, while a speaker at the press conference said hundreds of thousands of years.",
        "How should a reader weigh this? The fair reading is that the claim has been contested but not settled. The challengers showed that classical methods can reproduce parts of the data, and D-Wave argues that the full set of experiments is out of reach. A claim of this kind is resolved over years, as classical researchers either extend their methods to the hard cases or fail to. The same pattern followed Google's 2019 supremacy claim, which later classical work narrowed.",
      ],
    },
    {
      heading: "Annealing in practice: what customers actually do",
      body: [
        "Most of D-Wave's customer activity is in optimisation, including scheduling, logistics, and materials-related problems, usually run as a hybrid in which a classical solver and the annealer work together. Hybrid solvers are an honest way to deploy a machine whose strength is not general-purpose speed: the classical part handles problem structure and the annealer tackles the hard core. When you read a case study, ask whether the benchmark compared the hybrid solver with the best classical solver tuned for the same problem, and whether the improvement was in solution quality, time, or only in a custom metric.",
        "This site's Industries pages for logistics, manufacturing and finance describe the kinds of problems where annealing has been tried, and the Algorithms Database entry for quantum annealing explains the underlying method and its limits.",
      ],
    },
    {
      heading: "What to watch",
      body: [],
      bullets: [
        "Do independent classical groups extend their simulations to the biclique lattices and longer evolution times that D-Wave says are out of reach?",
        "Do D-Wave's customers publish head-to-head results against the best tuned classical solvers on the same problems?",
        "Does the company's plan for gate-model hardware produce published results that can be checked against other gate-model machines?",
        "How does D-Wave describe the boundary between what its annealers do well and what they cannot do?",
      ],
    },
  ],
  refs: [
    { title: "Beyond Classical: D-Wave's page on the Science paper", url: "https://dwavequantum.com/beyond-classical", publisher: "D-Wave", note: "Source for the claim, the problem, the Frontier comparison and the company's quoted caveats. The page lists no rebuttals." },
    { title: "D-Wave reports quantum supremacy, stirs immediate challenge and rebuttal", url: "https://www.hpcwire.com/2025/03/13/d-wave-reports-quantum-supremacy-stirs-immediate-challenge-and-rebuttal/", publisher: "HPCwire", note: "Source for the Flatiron and EPFL preprint challenges and D-Wave's press-conference response." },
  ],
};
