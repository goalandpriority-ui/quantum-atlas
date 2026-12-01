export const VARIATIONAL_REVIEWED = "December 2026";

export type VSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "qaoa" | "vqe" | "params" | "memory";
};

export type VGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: VSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "E. Farhi, J. Goldstone and S. Gutmann, “A Quantum Approximate Optimization Algorithm” (2014)", note: "The paper that introduced QAOA.", href: "/research/farhi-qaoa-2014" },
  { label: "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor” (2014)", note: "The first experimental VQE.", href: "/research/peruzzo-variational-eigensolver-2014" },
  { label: "A. Kandala et al., “Hardware-efficient variational quantum eigensolver for small molecules and quantum magnets” (2017)", note: "Introduced the hardware-efficient ansatz style used in this lab.", href: "/research/kandala-hardware-efficient-vqe-2017" },
  { label: "J. McClean et al., “Barren plateaus in quantum neural network training landscapes” (2018)", note: "Shows why training can fail for deep random circuits.", href: "/research/mcclean-barren-plateaus-2018" },
  { label: "J. Preskill, “Quantum computing in the NISQ era and beyond” (2018)", note: "Context for why short, hybrid circuits matter.", href: "/research/preskill-nisq-era-2018" },
  { label: "K. Mitarai et al. (2018) and M. Schuld et al. (2019) on analytic gradients of quantum circuits", note: "Sources usually cited for the parameter-shift rule." },
];

export const guides: VGuide[] = [
  {
    slug: "what-are-variational-quantum-algorithms",
    title: "What are variational quantum algorithms?",
    summary: "The hybrid loop that tunes a short quantum circuit with a classical optimiser, and why it was designed for noisy machines.",
    minutes: 7,
    sections: [
      {
        h: "The loop",
        p: ["A variational algorithm splits the work between two machines. A quantum computer runs a short circuit whose gates have adjustable angles, and reports a number: the value of a cost function. A classical computer looks at that number, chooses better angles, and sends them back. This repeats until the cost stops improving."],
        list: [
          "Prepare a state with a circuit that depends on parameters θ.",
          "Measure the cost, for example an energy or an expected cut value.",
          "Let a classical optimiser propose new parameters.",
          "Repeat until the cost converges.",
        ],
      },
      {
        h: "Why this design",
        p: ["Circuits that are short need only a short coherence time. The heavy, repetitive search is handed to a classical optimiser, which is cheap and reliable. This is why variational methods are the standard example of algorithms for noisy, intermediate-scale machines, a term introduced in Preskill’s 2018 paper."],
      },
      {
        h: "The two examples in this lab",
        list: [
          "QAOA looks for a good answer to a combinatorial problem, here MaxCut.",
          "VQE looks for the lowest-energy state of a Hamiltonian, here two small spin chains.",
        ],
      },
      {
        h: "What the lab does and does not show",
        p: ["Everything here is an exact statevector simulation of at most six qubits, with no hardware noise. It shows how the method behaves. It does not show that the method is faster than a classical computer, and the last guide explains why that question is still open."],
      },
    ],
    tryIt: [{ label: "QAOA tab", href: "/vqe-qaoa-playground" }, { label: "Dictionary: variational quantum algorithm", href: "/dictionary/variational-quantum-algorithm" }, { label: "Dictionary: hybrid quantum-classical", href: "/dictionary/hybrid-quantum-classical" }],
    faq: [
      { q: "Why is the optimiser classical?", a: "Choosing new parameters is ordinary numerical optimisation, which classical computers do well. The quantum computer is used only for the part that is hard to simulate: evaluating the cost." },
      { q: "Does the loop always converge to the best answer?", a: "No. It can stop at a local minimum or a flat region, and the circuit may be unable to represent the best answer at all." },
      { q: "Is this the same as machine learning?", a: "It shares the idea of tuning parameters against a cost function, but the model is a quantum circuit and the cost comes from measurements." },
    ],
    related: ["qaoa-explained-layer-by-layer", "vqe-explained-the-variational-principle"],
  },
  {
    slug: "qaoa-explained-layer-by-layer",
    title: "QAOA explained, layer by layer",
    summary: "How the cost phase and the mixer combine, what γ and β do, and what the p parameter controls.",
    minutes: 8,
    sections: [
      {
        h: "The recipe",
        p: ["QAOA, the Quantum Approximate Optimization Algorithm, starts every qubit in the equal superposition of all bit strings. Then it repeats p layers. Each layer has two steps with one angle each."],
        list: [
          "Cost step with angle γ: give each bit string x a phase e^(−iγ·C(x)), where C(x) is the value being maximised. Better strings are rotated further.",
          "Mixer step with angle β: apply an RX(2β) rotation to every qubit, which turns phase differences into probability differences.",
        ],
        formula: ["|ψ⟩ = Π over layers [ Mixer(β) · Cost(γ) ] |+…+⟩", "⟨C⟩ = Σₓ P(x)·C(x)"],
      },
      {
        h: "What the angles mean",
        p: ["With γ = 0 or β = 0 nothing useful happens: the state stays uniform and ⟨C⟩ equals half the number of edges, the value of random guessing. The lab’s test checks this for all seven graphs. Between those extremes, interference builds up probability on strings with large cut values."],
      },
      {
        h: "What p controls",
        p: ["Each extra layer adds two parameters and gives the circuit more freedom. In this lab, for the 6-cycle the best expected-cut ratio found rises from 0.750 at p = 1 to 0.833 at p = 2 and 1.000 at p = 3. The table in the next guide has all seven graphs. More layers also mean a deeper circuit, which on real hardware means more noise."],
      },
      {
        h: "Reading the landscape",
        p: ["For p = 1 the expected cut depends on just two numbers, so the lab draws it as a map over γ from 0 to 2π and β from 0 to π. Bright regions are good. The map repeats and has several equivalent peaks, which is why different optimiser starts can land on different but equally good parameters."],
      },
    ],
    tryIt: [{ label: "QAOA tab: drag γ and β for the hexagon", href: "/vqe-qaoa-playground" }, { label: "Algorithm page: QAOA", href: "/algorithms/qaoa" }, { label: "Research: Farhi et al. 2014", href: "/research/farhi-qaoa-2014" }],
    faq: [
      { q: "Is QAOA guaranteed to find the best cut?", a: "No. It produces a probability distribution over cuts. With small p the best cut may have a low probability." },
      { q: "Why does the mixer use RX?", a: "It is a simple rotation that mixes each bit between 0 and 1, so probability can flow between neighbouring strings." },
      { q: "Does a bigger p always help?", a: "In the table of the next guide the best value found never decreased as p grew, which is expected in a noiseless simulation because a deeper circuit can imitate a shallower one. On hardware, noise can cancel the gain." },
    ],
    related: ["maxcut-with-qaoa-graphs-and-ratios", "what-are-variational-quantum-algorithms"],
  },
  {
    slug: "maxcut-with-qaoa-graphs-and-ratios",
    title: "MaxCut with QAOA: graphs and approximation ratios",
    summary: "What MaxCut asks, how the approximation ratio is defined, and the exact numbers for seven small graphs.",
    minutes: 8,
    sections: [
      {
        h: "The problem",
        p: ["Colour every node of a graph black or white. An edge is cut when its two ends have different colours. MaxCut asks for the colouring that cuts the most edges. Each colouring is a bit string, so n nodes need n qubits."],
      },
      {
        h: "Approximation ratio",
        p: ["The ratio is the expected cut ⟨C⟩ divided by the true maximum. A coin-flip colouring cuts half the edges on average, so any ratio above half the edges divided by the maximum is better than guessing. The lab finds the true maximum by checking all 2ⁿ colourings, which is easy for six nodes."],
        formula: ["ratio = ⟨C⟩ / maximum cut"],
      },
      {
        h: "Results for seven small graphs",
        table: "qaoa",
      },
      {
        h: "What to notice",
        list: [
          "Odd cycles cannot be cut completely: the triangle’s best is 2 of 3 edges, and the pentagon’s is 4 of 5.",
          "At p = 1 the square and the hexagon both reach a ratio of 0.750 to three decimal places in this lab’s calculation.",
          "The house and prism graphs need more layers than the others to get close.",
        ],
        callout: "The values come from a derivative-free optimiser started from random points. They are lower bounds on the best possible values for that p, not proofs of the optimum.",
      },
    ],
    tryIt: [{ label: "QAOA tab: choose a graph and press Optimise", href: "/vqe-qaoa-playground" }, { label: "Dictionary: QAOA", href: "/dictionary/qaoa" }],
    faq: [
      { q: "Is MaxCut hard?", a: "In general it is an NP-hard problem, which is why it is a popular test problem. Tiny graphs like these are trivial for a classical computer." },
      { q: "Why do different graphs need different p?", a: "The structure of the graph decides how much interference the circuit must build up before the best cuts dominate." },
      { q: "Can QAOA do better than classical MaxCut solvers?", a: "That is an open research question. This lab makes no such claim." },
    ],
    related: ["qaoa-explained-layer-by-layer", "optimisers-local-minima-and-shot-noise"],
  },
  {
    slug: "vqe-explained-the-variational-principle",
    title: "VQE explained: the variational principle",
    summary: "Why any state’s energy is an upper bound on the ground energy, and how VQE exploits that.",
    minutes: 8,
    sections: [
      {
        h: "The goal",
        p: ["The Hamiltonian H of a system lists the energy of every state. The ground state is the state with the lowest energy, and finding it is central to chemistry and materials science. For n qubits the matrix has 2ⁿ rows, so exact methods get expensive quickly."],
      },
      {
        h: "The variational principle",
        p: ["For any normalised state |ψ⟩, the average energy ⟨ψ|H|ψ⟩ is never below the lowest energy of H. So if you try many states and keep the lowest energy, you approach the ground energy from above. The lab’s tests checked this for several models, sizes and depths: no energy ever fell below the exact value."],
        formula: ["E(θ) = ⟨ψ(θ)| H |ψ(θ)⟩ ≥ E₀"],
      },
      {
        h: "The VQE loop",
        list: [
          "Write H as a sum of Pauli strings such as Z⊗Z and X⊗I.",
          "Prepare |ψ(θ)⟩ with a parameterised circuit, the ansatz.",
          "Measure each Pauli term and add them up with their coefficients to get E(θ).",
          "Update θ to lower E, and repeat.",
        ],
      },
      {
        h: "The two models in the lab",
        list: [
          "Transverse-field Ising chain: H = −Σ Z·Z − h Σ X. With two qubits the lab’s test confirms the exact energy −√(1 + 4h²).",
          "Heisenberg chain: H = Σ (X·X + Y·Y + Δ Z·Z). With two qubits and Δ = 1 the exact energy is −3, and the four-qubit chain gives −6.4641, which equals −(3 + 2√3).",
        ],
      },
      {
        h: "Molecules",
        p: ["Chemistry applications write the molecule’s electrons as qubits and the energy as a Pauli sum. This lab does not include a molecule, because the coefficients depend on the geometry and the basis set and must be taken from a chemistry package, not typed from memory. See the site’s chemistry pages for context."],
      },
    ],
    tryIt: [{ label: "VQE tab: set 2 qubits and compare to −√(1+4h²)", href: "/vqe-qaoa-playground" }, { label: "Algorithm page: VQE", href: "/algorithms/vqe" }, { label: "Research: Peruzzo et al. 2014", href: "/research/peruzzo-variational-eigensolver-2014" }],
    faq: [
      { q: "Does VQE find the true ground state?", a: "Only if the ansatz can represent it and the optimiser reaches it. Otherwise it gives an upper bound." },
      { q: "Why is the energy never below the exact value?", a: "That is the variational principle: no state can have lower average energy than the ground state." },
      { q: "How is the energy measured on a real device?", a: "Each Pauli term is estimated from repeated measurements in a suitable basis, so the result has shot noise." },
    ],
    related: ["choosing-an-ansatz-expressibility-and-trainability", "gradients-and-the-parameter-shift-rule"],
  },
  {
    slug: "choosing-an-ansatz-expressibility-and-trainability",
    title: "Choosing an ansatz: expressibility versus trainability",
    summary: "The hardware-efficient ansatz used in the lab, how its parameters grow, and why more is not always better.",
    minutes: 8,
    sections: [
      {
        h: "What an ansatz is",
        p: ["The ansatz is the parameterised circuit that prepares the trial state. Its choice decides which states VQE can reach at all. If the true ground state is not in the family, no optimiser will find it."],
      },
      {
        h: "The lab’s ansatz",
        p: ["Layers of RY rotations on every qubit, separated by a ladder of CNOT gates, with a final RY layer. It is a hardware-efficient style of ansatz, the kind used in Kandala et al. 2017: it uses only gates that are cheap on many devices. Because RY and CNOT have real matrices, the state has real amplitudes, which suits Hamiltonians whose matrices are real, as here."],
        table: "params",
      },
      {
        h: "Depth versus accuracy",
        p: ["With the same optimiser settings, deeper circuits can reach lower energies. The table shows this for three qubits."],
        table: "vqe",
      },
      {
        h: "The trade-off",
        list: [
          "Too shallow: the family is too small and the error cannot reach zero.",
          "Too deep: more parameters make the optimisation harder, and on hardware more gates mean more noise.",
          "Random deep circuits can have nearly flat cost landscapes. This is the barren plateau problem, described by McClean et al. in 2018. Check the original paper for the precise statement.",
        ],
      },
    ],
    tryIt: [{ label: "Layers vs accuracy tab", href: "/vqe-qaoa-playground" }, { label: "Dictionary: ansatz", href: "/dictionary/ansatz" }, { label: "Dictionary: barren plateau", href: "/dictionary/barren-plateau" }],
    faq: [
      { q: "Is the hardware-efficient ansatz always best?", a: "No. It is easy to run but has no knowledge of the problem. Problem-inspired ansätze use the structure of the Hamiltonian." },
      { q: "Why does the lab use RY and not RX or RZ?", a: "RY keeps all amplitudes real, which matches the real Hamiltonians in the lab and keeps the simulation simple." },
      { q: "What is a barren plateau?", a: "A region where the gradient of the cost is extremely small everywhere, so the optimiser cannot tell which way to go." },
    ],
    related: ["vqe-explained-the-variational-principle", "optimisers-local-minima-and-shot-noise"],
  },
  {
    slug: "gradients-and-the-parameter-shift-rule",
    title: "Gradients and the parameter-shift rule",
    summary: "How a quantum circuit’s exact gradient is obtained from two extra runs, and what that costs.",
    minutes: 7,
    sections: [
      {
        h: "Why gradients",
        p: ["Gradient descent moves each parameter against the slope of the cost. On a classical computer the slope comes from calculus. On a quantum device you cannot look inside the circuit, but you can run it at shifted parameter values."],
      },
      {
        h: "The rule",
        p: ["For a gate of the form e^(−iθP/2), where P is a Pauli operator, the slope is exact and needs only two evaluations. For the RY rotations in this lab:"],
        formula: ["∂E/∂θ = [ E(θ + π/2) − E(θ − π/2) ] / 2"],
        callout: "The lab’s test compares this rule with a finite-difference estimate for two different models and ansatz depths. The two agree to better than one part in a million.",
      },
      {
        h: "What it costs",
        p: ["Every gradient needs two circuit evaluations per parameter. A four-qubit circuit with three layers has 16 parameters, so each optimiser step costs 32 evaluations plus one to record the energy. With 150 steps that is thousands of runs. On hardware every run itself means many shots."],
      },
      {
        h: "Alternatives",
        p: ["Derivative-free methods, such as the Nelder-Mead search used for QAOA in this lab, need no gradients but take more steps as the number of parameters grows. The parameter-shift rule is usually credited to Mitarai et al. and Schuld et al.; check the originals for the exact conditions."],
      },
    ],
    tryIt: [{ label: "VQE tab: watch evaluations grow with layers", href: "/vqe-qaoa-playground" }],
    faq: [
      { q: "Is the parameter-shift rule an approximation?", a: "No. For gates of this form it is exact. Only the finite number of measurement shots adds noise." },
      { q: "Why π/2?", a: "The shift is tied to the gate’s eigenvalue structure. Other gates need other shifts or more terms." },
      { q: "Can I use finite differences on hardware?", a: "You can, but with shot noise a small step makes the estimate very noisy." },
    ],
    related: ["optimisers-local-minima-and-shot-noise", "vqe-explained-the-variational-principle"],
  },
  {
    slug: "optimisers-local-minima-and-shot-noise",
    title: "Optimisers, local minima and shot noise",
    summary: "Why the same algorithm can give different answers, and what real measurement noise adds.",
    minutes: 8,
    sections: [
      {
        h: "Different starts, different answers",
        p: ["The cost landscape of a variational circuit can have many valleys. Where you start decides which valley you reach. In the lab’s four-qubit Heisenberg chain with one and two layers, the best energy over four starts and 250 steps was identical to five decimal places, which suggests the optimiser kept falling into the same valley rather than that the second layer was useless. Press “New random start” on the VQE tab to see runs end at different energies."],
        callout: "A stuck optimiser is not evidence that the ansatz is too small. Always try several starts before drawing a conclusion.",
      },
      {
        h: "QAOA also has many peaks",
        p: ["The QAOA landscape repeats in γ and has symmetric peaks, so many parameter settings are equally good. The lab’s Optimise button starts from six random points and keeps the best."],
      },
      {
        h: "Shot noise",
        p: ["On a real device the cost is estimated from a finite number of measurements. The error of an average over N shots shrinks only like 1/√N. The QAOA tab lets you resample the average cut from 20, 200 or 2000 shots and compare it with the exact value."],
        list: [
          "20 shots: the average moves visibly between resamples.",
          "2000 shots: it stays close to the exact value.",
          "Because the optimiser compares noisy numbers, small improvements can be lost in the noise.",
        ],
      },
      {
        h: "Hardware noise is another layer",
        p: ["Gate errors and decoherence change the cost itself, not just its estimate. The Noise Lab shows the size of that effect for single qubits."],
      },
    ],
    tryIt: [{ label: "QAOA tab: resample shots", href: "/vqe-qaoa-playground" }, { label: "Noise and Decoherence Lab", href: "/quantum-noise-lab" }],
    faq: [
      { q: "Which optimiser is best?", a: "There is no single winner. Gradient methods are efficient when gradients are cheap and noise is low; derivative-free methods are robust but need more evaluations." },
      { q: "How many random starts are enough?", a: "There is no rule. The lab uses six for QAOA and four for the depth comparison." },
      { q: "Does the lab simulate shot noise in VQE?", a: "No. The VQE energies are exact. Shot noise is shown only in the QAOA sampling box." },
    ],
    related: ["gradients-and-the-parameter-shift-rule", "do-variational-algorithms-beat-classical-computers"],
  },
  {
    slug: "do-variational-algorithms-beat-classical-computers",
    title: "Do variational algorithms beat classical computers?",
    summary: "An honest look at what is known, using the lab’s own memory numbers as a baseline.",
    minutes: 8,
    sections: [
      {
        h: "What the lab shows",
        p: ["Every instance in this lab is tiny and is solved exactly by a laptop in a fraction of a second. The brute-force MaxCut search checks 2ⁿ colourings and the matrix diagonalisation handles a 16 × 16 matrix. Nothing here demonstrates an advantage, and the lab does not claim one."],
      },
      {
        h: "Why exact simulation does not scale",
        p: ["Holding the state of n qubits needs 2ⁿ complex numbers. The table shows how quickly that grows."],
        table: "memory",
      },
      {
        h: "What is open",
        p: ["Whether QAOA or VQE give a practical advantage on useful problems is an active research question. Classical heuristics for MaxCut and classical methods for ground states are strong, and results change as both sides improve. Treat any specific claim you read, including the claims on this site’s own research pages, as something to check at the source."],
      },
      {
        h: "Why people still study them",
        list: [
          "They fit machines with limited circuit depth.",
          "They are a clean way to learn how quantum circuits can be trained.",
          "Ideas from them carry over to other hybrid methods.",
        ],
      },
    ],
    tryIt: [{ label: "Cost of running it tab", href: "/vqe-qaoa-playground" }, { label: "Research: Preskill 2018", href: "/research/preskill-nisq-era-2018" }, { label: "Dictionary: NISQ", href: "/dictionary/nisq" }],
    faq: [
      { q: "Is QAOA proven faster than classical algorithms?", a: "No such proof is established for useful problems. Check recent literature for the current state." },
      { q: "Can VQE simulate molecules too big for classical methods?", a: "That is the hoped-for application, but it depends on circuit depth, noise and optimisation, which are all challenges today." },
      { q: "Why teach them if the advantage is unproven?", a: "Because they are the standard examples of hybrid algorithms and a good way to understand cost landscapes, ansätze and optimisation." },
    ],
    related: ["what-are-variational-quantum-algorithms", "maxcut-with-qaoa-graphs-and-ratios"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
