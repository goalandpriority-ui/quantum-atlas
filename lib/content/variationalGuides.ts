import type { Reference } from "@/lib/content/gatesGuide";

export const VARIATIONAL_REVIEWED = "14 December 2026";

export type VSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "qaoa" | "vqe" | "params" | "memory";
  code?: { title: string; code: string; note?: string }[];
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

export const references: Reference[] = [
  { label: "E. Farhi, J. Goldstone and S. Gutmann, “A Quantum Approximate Optimization Algorithm”, arXiv:1411.4028 (2014)", url: "https://arxiv.org/pdf/1411.4028", note: "Introduces QAOA with the operators U(C,γ) = e^(−iγC) and U(B,β) = e^(−iβB) from the uniform superposition. Reports the ratios 3/4, 5/6, 7/8, 9/10, 11/12 and 13/14 for MaxCut on rings at p = 1 to 6, and a worst case of 0.6924 for 3-regular graphs at p = 1." },
  { label: "A. Peruzzo et al., “A variational eigenvalue solver on a photonic quantum processor”, Nature Communications 5, 4213 (2014), arXiv:1304.3061", url: "https://ar5iv.labs.arxiv.org/html/1304.3061", note: "The first VQE experiment: a two-qubit photonic chip computes energies for the He–H+ molecule, a classical optimiser picks the next parameters, and more than 96% of the data fall within chemical accuracy." },
  { label: "A. Kandala et al., “Hardware-efficient variational quantum eigensolver for small molecules and quantum magnets”, Nature 549, 242 (2017), arXiv:1704.05018", url: "https://ar5iv.labs.arxiv.org/html/1704.05018", note: "VQE on a six-transmon processor with Euler rotations and cross-resonance entanglers, the SPSA optimiser, H2, LiH and BeH2 on 2, 4 and 6 qubits, and a four-qubit Heisenberg model in a field." },
  { label: "J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush and H. Neven, “Barren plateaus in quantum neural network training landscapes”, Nature Communications 9, 4812 (2018)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6240101/", note: "Shows that for random parameterised circuits the variance of the gradient falls exponentially with the number of qubits, links this to 2-designs, and suggests structured initial guesses or segment-by-segment pre-training." },
  { label: "M. Cerezo, A. Sone, T. Volkoff, L. Cincio and P. J. Coles, “Cost function dependent barren plateaus in shallow parametrized quantum circuits”, Nature Communications 12, 1791 (2021)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7979934", note: "Global cost functions give barren plateaus even for shallow circuits; local cost functions give at worst a polynomially vanishing gradient when the depth is O(log n)." },
  { label: "M. Schuld, V. Bergholm, C. Gogolin, J. Izaac and N. Killoran, “Evaluating analytic gradients on quantum hardware”, arXiv:1811.11184 (2018)", url: "https://ar5iv.arxiv.org/html/1811.11184", note: "States the parameter-shift rule for gates whose generator has eigenvalues ±r: shift by π/(4r) and multiply the difference by r. Credits Mitarai et al. with the earlier method." },
  { label: "K. Mitarai, M. Negoro, M. Kitagawa and K. Fujii, “Quantum circuit learning”, Physical Review A 98, 032309 (2018), arXiv:1803.00745", url: "https://arxiv.org/abs/1803.00745v3", note: "A low-depth hybrid quantum-classical method for learning with parameterised circuits, cited by Schuld et al. as the origin of the shift method for gradients." },
  { label: "J. Preskill, “Quantum Computing in the NISQ era and beyond”, Quantum 2, 79 (2018), arXiv:1801.00862", url: "https://ar5iv.arxiv.org/html/1801.00862", note: "Defines Noisy Intermediate-Scale Quantum technology and asks whether QAOA or VQE will beat classical approximate methods: “Nobody knows, but we’re going to try it and see how well we can do.”" },
  { label: "M. Cerezo et al., “Variational quantum algorithms”, Nature Reviews Physics 3, 625 (2021), arXiv:2012.09265", url: "https://ar5iv.labs.arxiv.org/html/2012.09265", note: "A review of the field: hardware-efficient and problem-inspired ansätze, the parameter-shift rule, and the open challenges of trainability, accuracy and efficiency." },
  { label: "L. Bittel and M. Kliesch, “Training variational quantum algorithms is NP-hard”, arXiv:2101.07267 (2021)", url: "https://ar5iv.labs.arxiv.org/html/2101.07267", note: "Shows that the classical optimisation inside a variational algorithm is NP-hard even for systems of logarithmically many qubits or free fermions." },
  { label: "M. X. Goemans and D. P. Williamson, “Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming”, Journal of the ACM 42(6) (1995)", url: "https://math.mit.edu/~goemans/PAPERS/maxcut-jacm.pdf", note: "The classical MaxCut algorithm whose expected cut is always at least 0.87856 times the optimum, the usual yardstick for QAOA ratios." },
  { label: "M. P. Harrigan et al., “Quantum approximate optimization of non-planar graph problems on a planar superconducting processor”, Nature Physics 17, 332 (2021), arXiv:2004.04197", url: "https://ar5iv.labs.arxiv.org/html/2004.04197", note: "QAOA on Google’s Sycamore with up to 23 qubits: performance rises with depth for problems native to the chip, and falls with size for problems that need compiling." },
  { label: "IBM Quantum, “Quantum approximate optimization algorithm” tutorial (Qiskit)", url: "https://quantum.cloud.ibm.com/docs/en/tutorials/quantum-approximate-optimization-algorithm.md", note: "Builds MaxCut QAOA with QAOAAnsatz, SparsePauliOp and the Estimator and Sampler primitives, optimises with COBYLA, and scales the workflow to a 100-node graph." },
  { label: "PennyLane documentation, qml.gradients.param_shift", url: "https://docs.pennylane.ai/en/stable/code/api/pennylane.gradients.param_shift.html", note: "The library function that applies the parameter-shift rule; its default recipe uses two terms with coefficients ±1/2 and shifts ±π/2." },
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
        p: ["Circuits that are short need only a short coherence time. The heavy, repetitive search is handed to a classical optimiser, which is cheap and reliable. This is why variational methods are the standard example of algorithms for noisy, intermediate-scale machines. The term comes from Preskill’s 2018 paper, which defines NISQ as Noisy Intermediate-Scale Quantum technology and expects such machines to have from 50 to a few hundred qubits, with noise that limits how large a circuit can run reliably.", "Peruzzo and colleagues described the split clearly in the first VQE paper in 2014: a quantum processing unit calculates the expectation value of a Hamiltonian, and a classical minimisation algorithm decides the new state parameters and feeds them back. Every variational method since then uses the same division of labour, whatever the problem."],
      },
      {
        h: "The two examples in this lab",
        list: [
          "QAOA looks for a good answer to a combinatorial problem, here MaxCut.",
          "VQE looks for the lowest-energy state of a Hamiltonian, here two small spin chains.",
        ],
      },
      {
        h: "What one round of the loop costs",
        p: ["One round needs the cost at the current parameters, and usually more evaluations to decide where to move. On real hardware each evaluation is itself an average over many repeated runs of the circuit, called shots, because a single measurement returns only one bit string. That is the main practical cost of variational methods: not the circuit, which is short, but the number of times it must be run. The gradients guide below counts these evaluations for the lab’s own circuits."],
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
        p: ["QAOA, the Quantum Approximate Optimization Algorithm, was introduced by Farhi, Goldstone and Gutmann in 2014. It starts every qubit in the equal superposition of all bit strings, the state the paper calls |s⟩. Then it repeats p layers. Each layer has two steps with one angle each."],
        list: [
          "Cost step with angle γ: give each bit string x a phase e^(−iγ·C(x)), where C(x) is the value being maximised. Better strings are rotated further.",
          "Mixer step with angle β: apply an RX(2β) rotation to every qubit, which turns phase differences into probability differences.",
        ],
        formula: ["|ψ⟩ = Π over layers [ Mixer(β) · Cost(γ) ] |+…+⟩", "⟨C⟩ = Σₓ P(x)·C(x)"],
      },
      {
        h: "The same recipe in the paper’s notation",
        p: ["The paper writes the cost step as the operator U(C,γ) = e^(−iγC) and the mixer as U(B,β) = e^(−iβB), where B is the sum of the single-bit σˣ operators, one for each qubit. Because e^(−iβσˣ) is exactly an RX rotation by 2β, the lab’s mixer step is the paper’s U(B,β). The paper also notes that γ can be restricted to the range 0 to 2π and β to 0 to π, which is why the lab’s landscape map covers exactly those ranges.", "The paper defines Mₚ as the best expected cost that p layers can reach and shows that Mₚ tends to the true maximum of C as p grows without limit. So in principle enough layers always find the best answer. The practical question is how fast the ratio improves for small p, which the next section answers for rings."],
      },
      {
        h: "What the original paper found for rings",
        p: ["For MaxCut on a ring, a graph where every node has exactly two neighbours, Farhi and colleagues computed the best ratio numerically. For p = 1, 2, 3, 4, 5 and 6 they found 3/4, 5/6, 7/8, 9/10, 11/12 and 13/14, correct to 13 decimal places, and concluded that the pattern is (2p + 1)/(2p + 2) for all p. That conclusion is drawn from the numbers, not proved.", "The lab’s hexagon is a six-node ring. Its optimiser finds ratios of 0.750 at p = 1 and 0.833 at p = 2, the same as 3/4 and 5/6. At p = 3 the lab finds 1.000, higher than 7/8. My reading, not a statement from the paper, is that the paper’s ring analysis looks at the part of the ring within p steps of each edge, and a ring of only six nodes is too small to hold that part at p = 3 without it closing on itself. Small graphs can therefore do better than the large-ring formula."],
        formula: ["ring ratio from the paper: (2p + 1)/(2p + 2)", "p = 1 → 0.750   p = 2 → 0.833   p = 3 → 0.875"],
      },
      {
        h: "What the angles mean",
        p: ["With γ = 0 or β = 0 nothing useful happens: the probabilities stay uniform and ⟨C⟩ equals half the number of edges, the value of random guessing. The first Python script in the check guide prints that random-guess value for all seven graphs. Between those extremes, interference builds up probability on strings with large cut values."],
      },
      {
        h: "What p controls",
        p: ["Each extra layer adds two parameters and gives the circuit more freedom. In this lab, for the 6-cycle the best expected-cut ratio found rises from 0.750 at p = 1 to 0.833 at p = 2 and 1.000 at p = 3. The best p = 1 angles it finds for the hexagon are γ = 5π/4 and β = π/8, which give an expected cut of exactly 4.5 of 6 edges. The table in the next guide has all seven graphs. More layers also mean a deeper circuit, which on real hardware means more noise."],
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
          "At p = 1 the square and the hexagon both reach a ratio of 0.750 to three decimal places in this lab’s calculation, the value the original paper reports for rings.",
          "The triangle already reaches its best cut of 2 at p = 1, and the square, K4 and the pentagon reach theirs at p = 2.",
          "The house and prism graphs need more layers than the others to get close.",
        ],
        callout: "The values come from a derivative-free optimiser started from random points. They are lower bounds on the best possible values for that p, not proofs of the optimum.",
      },
      {
        h: "Two yardsticks from the literature",
        p: ["Two published numbers help to read the table. The first is from the original QAOA paper: on any 3-regular graph, where every node has three neighbours, QAOA with p = 1 always reaches an expected cut of at least 0.6924 times the best cut. Two of the lab’s graphs are 3-regular, the complete graph K4 and the triangular prism, and their p = 1 ratios of 0.924 and 0.848 are well above that worst-case floor. A worst-case bound is about the hardest graphs, so small, symmetric graphs are expected to beat it.", "The second is the classical algorithm of Goemans and Williamson from 1995. It solves a relaxed version of the problem by semidefinite programming and rounds the answer, and its expected cut is always at least 0.87856 times the optimum, on any graph. At p = 1 the lab’s square, house, hexagon and prism all stay below that classical guarantee, and only more layers bring them above it. Comparing a QAOA ratio on one graph with a guarantee that holds on every graph is not a fair contest in either direction, but it shows why a ratio of 0.75 is not impressive on its own."],
      },
      {
        h: "How many best answers each graph has",
        p: ["A graph usually has more than one best colouring, and at least two, because swapping black and white everywhere cuts the same edges. The square and the hexagon have exactly two, the alternating patterns. The triangle, K4 and the prism have six, the house has four and the pentagon has ten. When QAOA spreads probability over several best strings at once, any of them counts as a success, which is one reason the measured cut can be good even when no single string has a large probability."],
      },
    ],
    tryIt: [{ label: "QAOA tab: choose a graph and press Optimise", href: "/vqe-qaoa-playground" }, { label: "Dictionary: QAOA", href: "/dictionary/qaoa" }],
    faq: [
      { q: "Is MaxCut hard?", a: "Checking every colouring takes 2ⁿ steps, which is hopeless for large graphs, and no classical method is known that always finds the exact answer quickly. That is why approximation algorithms such as Goemans and Williamson’s exist. Tiny graphs like these are trivial for a classical computer." },
      { q: "Why do different graphs need different p?", a: "The structure of the graph decides how much interference the circuit must build up before the best cuts dominate." },
      { q: "Can QAOA do better than classical MaxCut solvers?", a: "That has not been shown. The classical Goemans and Williamson algorithm guarantees 0.87856 of the optimum on every graph, while the proven QAOA guarantee at p = 1 on 3-regular graphs is 0.6924. This lab makes no claim either way." },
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
        p: ["For any normalised state |ψ⟩, the average energy ⟨ψ|H|ψ⟩ is never below the lowest energy of H. So if you try many states and keep the lowest energy, you approach the ground energy from above. This has to hold for every run, and in the depth table of the ansatz guide every error is positive or zero up to rounding. Peruzzo and colleagues framed the same idea as a variational problem on the Rayleigh-Ritz quotient, the ratio ⟨ψ|H|ψ⟩/⟨ψ|ψ⟩."],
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
          "Transverse-field Ising chain: H = −Σ Z·Z − h Σ X. With two qubits the exact energy is −√(1 + 4h²), which the fourth Python script confirms for h = 0.5, 1 and 1.5.",
          "Heisenberg chain: H = Σ (X·X + Y·Y + Δ Z·Z). With two qubits and Δ = 1 the exact energy is −3, and the four-qubit chain gives −6.4641, which equals −(3 + 2√3).",
        ],
      },
      {
        h: "Molecules",
        p: ["Chemistry applications write the molecule’s electrons as qubits and the energy as a Pauli sum. This lab does not include a molecule, because the coefficients depend on the geometry and the basis set and must come from a chemistry package rather than be typed in by hand.", "The experiments show the scale. Peruzzo and colleagues used a two-qubit photonic chip for the He–H+ molecule and report that more than 96% of their data were within chemical accuracy. Kandala and colleagues at IBM used a six-qubit superconducting processor for H2, LiH and BeH2, on 2, 4 and 6 qubits respectively, and also a four-qubit Heisenberg model on a square lattice in a magnetic field, close in spirit to the lab’s Heisenberg chain."],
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
        p: ["Layers of RY rotations on every qubit, separated by a ladder of CNOT gates, with a final RY layer. It is a hardware-efficient style of ansatz, the idea used by Kandala et al. in 2017: it uses only gates that are cheap on the device. Their version was richer, with arbitrary single-qubit Euler rotations and entanglers built from the cross-resonance gates of their superconducting chip, where this lab keeps only RY and CNOT. Because RY and CNOT have real matrices, the state has real amplitudes, which suits Hamiltonians whose matrices are real, as here."],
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
          "Random deep circuits can have nearly flat cost landscapes. This is the barren plateau problem, described by McClean et al. in 2018.",
        ],
      },
      {
        h: "What the barren plateau papers show",
        p: ["McClean and colleagues showed that when the parameters of a sufficiently random circuit are chosen at random, the variance of the gradient falls exponentially with the number of qubits, so the chance of finding a useful slope is exponentially small. They linked this to the circuits forming 2-designs, a technical measure of how random they are. Their numerical check used one-dimensional random circuits with a layer of single-qubit rotations on all qubits followed by nearest-neighbour controlled-phase gates, with a ZZ cost on the first two qubits, for even numbers of qubits from 2 to 24. They suggested structured initial guesses or pre-training the circuit segment by segment as ways around the problem.", "Cerezo and colleagues added in 2021 that the cost function matters too. A global cost, one that looks at all qubits at once, gives barren plateaus even for shallow circuits. A local cost, built from observables on a few qubits, gives at worst a polynomially vanishing gradient as long as the depth grows no faster than the logarithm of the number of qubits. The Hamiltonians in this lab are sums of terms on one or two neighbouring qubits, which is the local kind."],
      },
    ],
    tryIt: [{ label: "Layers vs accuracy tab", href: "/vqe-qaoa-playground" }, { label: "Dictionary: ansatz", href: "/dictionary/ansatz" }, { label: "Dictionary: barren plateau", href: "/dictionary/barren-plateau" }],
    faq: [
      { q: "Is the hardware-efficient ansatz always best?", a: "No. It is easy to run but has no knowledge of the problem, and the 2021 review by Cerezo et al. notes that it can lead to trainability problems when randomly initialised. Problem-inspired ansätze, such as the unitary coupled cluster ansatz used in chemistry, use the structure of the Hamiltonian." },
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
        callout: "The fifth Python script compares this rule with a finite-difference estimate for a three-qubit, two-layer circuit with nine parameters. The largest difference is about 6 × 10⁻¹⁰, which is the rounding error of the finite difference, not of the rule.",
      },
      {
        h: "Where the rule comes from",
        p: ["Schuld and colleagues state the rule in general in their 2018 paper. If a gate is e^(−iμG) and its generator G has only the two eigenvalues ±r, then the derivative of any expectation value is r times the difference of two runs, shifted by s = π/(4r) on either side. They call this the parameter shift rule and note that it looks like a finite difference but uses a large shift and is exact. They credit Mitarai and colleagues with the earlier method.", "For an RY rotation the gate is e^(−iθY/2), so G = Y/2 and r = 1/2. The shift is then π/(4 · 1/2) = π/2 and the factor is 1/2, which is exactly the formula above. PennyLane’s param_shift function uses the same default recipe, with two terms, coefficients ±1/2 and shifts ±π/2."],
        formula: ["∂f/∂μ = r · [ f(μ + s) − f(μ − s) ],   s = π/(4r)", "RY: r = 1/2, s = π/2"],
      },
      {
        h: "What it costs",
        p: ["Every gradient needs two circuit evaluations per parameter. A four-qubit circuit with three layers has 16 parameters, so each optimiser step costs 32 evaluations plus one to record the energy. With 150 steps that is thousands of runs. On hardware every run itself means many shots."],
      },
      {
        h: "Alternatives",
        p: ["Derivative-free methods, such as the Nelder-Mead search used for QAOA in this lab, need no gradients but take more steps as the number of parameters grows. For the hexagon at p = 1, six Nelder-Mead starts used 590 cost evaluations in total. Another route is SPSA, the method Kandala and colleagues used: it estimates a gradient direction from only two evaluations, however many parameters there are, at the price of a noisier step. Schuld and colleagues also note that the high errors of near-term devices can make finite-difference formulas impractical, which is one reason the exact shift rule is attractive."],
      },
    ],
    tryIt: [{ label: "VQE tab: watch evaluations grow with layers", href: "/vqe-qaoa-playground" }],
    faq: [
      { q: "Is the parameter-shift rule an approximation?", a: "No. For gates of this form it is exact. Only the finite number of measurement shots adds noise." },
      { q: "Why π/2?", a: "The shift is π/(4r), where ±r are the eigenvalues of the gate’s generator. For RY the generator is Y/2, so r = 1/2 and the shift is π/2. Gates with more than two eigenvalues need more terms." },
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
        h: "Why training is hard in principle",
        p: ["Getting stuck is not only a matter of bad luck. Bittel and Kliesch showed in 2021 that the classical optimisation inside a variational algorithm is NP-hard, even for systems of only logarithmically many qubits or for free fermions, which are otherwise easy to simulate. So no optimiser can be expected to find the best parameters efficiently in every case. Together with barren plateaus, this is why the 2021 review by Cerezo et al. lists trainability, alongside accuracy and efficiency, as the main open challenges."],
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
        p: ["Whether QAOA or VQE give a practical advantage on useful problems is an active research question. Preskill put it plainly in 2018: “Will NISQ technology running QAOA or VQE be able to outperform classical algorithms that find approximate solutions to the same problems? Nobody knows, but we’re going to try it and see how well we can do.” He also wrote that NISQ is not likely to change the world all by itself.", "Classical methods are strong. For MaxCut the 1995 algorithm of Goemans and Williamson guarantees 0.87856 of the optimum on every graph, while the proven QAOA guarantee at p = 1 on 3-regular graphs is 0.6924. Treat any specific claim you read, including the claims on this site’s own research pages, as something to check at the source."],
      },
      {
        h: "What hardware experiments have shown",
        p: ["The largest QAOA study in the references is by Harrigan and colleagues at Google, on up to 23 qubits of the Sycamore processor. For problems that match the chip’s own wiring, they saw performance increase with circuit depth, which they describe as a first. For MaxCut on 3-regular graphs and the Sherrington-Kirkpatrick model, which need extra gates to fit the chip, performance decreased as the problems grew. That is the noise of the previous guide showing up at scale."],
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
      { q: "Is QAOA proven faster than classical algorithms?", a: "No. None of the sources on this page claims a proven speed-up for useful problems, and Preskill’s answer to the question was “Nobody knows”." },
      { q: "Can VQE simulate molecules too big for classical methods?", a: "That is the hoped-for application, but it depends on circuit depth, noise and optimisation, which are all challenges today." },
      { q: "Why teach them if the advantage is unproven?", a: "Because they are the standard examples of hybrid algorithms and a good way to understand cost landscapes, ansätze and optimisation." },
    ],
    related: ["what-are-variational-quantum-algorithms", "maxcut-with-qaoa-graphs-and-ratios"],
  },  {
    slug: "check-variational-algorithms-in-python",
    title: "Check the lab’s QAOA and VQE numbers in Python",
    summary: "Short scripts that rebuild the lab’s results with NumPy, SciPy and Qiskit: the best cuts, the hexagon ratios, the exact ground energies, the parameter-shift rule and the memory table.",
    minutes: 12,
    sections: [
      {
        h: "Why rebuild the numbers",
        p: ["Every number in this lab comes from a small simulator written in TypeScript that runs in your browser. The scripts below repeat the main claims with separate code, so you can see that the tables are computed and not typed in. They were run on 14 December 2026 with Python 3.13.18, NumPy 2.5.5, SciPy 1.18.1 and Qiskit 2.6.3, and the printed output is copied under each one. Each script is short enough to read in a minute and runs in well under a minute on a laptop."],
      },
      {
        h: "Best cuts by brute force",
        p: ["The first script lists every colouring of each of the seven graphs and counts the cut edges. It prints the true maximum, how many colourings reach it and the average over all colourings, which is the value of random guessing and also the QAOA value when γ = 0."],
        code: [{ title: "MaxCut for the seven lab graphs", code: `from itertools import product

graphs = {
    "triangle": (3, [(0, 1), (1, 2), (2, 0)]),
    "square": (4, [(0, 1), (1, 2), (2, 3), (3, 0)]),
    "k4": (4, [(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]),
    "pentagon": (5, [(i, (i + 1) % 5) for i in range(5)]),
    "house": (5, [(0, 1), (1, 2), (2, 3), (3, 0), (0, 4), (1, 4)]),
    "hexagon": (6, [(i, (i + 1) % 6) for i in range(6)]),
    "prism": (6, [(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3), (0, 3), (1, 4), (2, 5)]),
}

def cut(edges, x):
    return sum(x[a] != x[b] for a, b in edges)

for name, (n, edges) in graphs.items():
    values = [cut(edges, x) for x in product((0, 1), repeat=n)]
    best = max(values)
    print(f"{name:9s} edges={len(edges)} max_cut={best} "
          f"optimal_colourings={values.count(best)} "
          f"random_guess_mean={sum(values) / len(values):.3f}")`, note: "Output:\ntriangle  edges=3 max_cut=2 optimal_colourings=6 random_guess_mean=1.500\nsquare    edges=4 max_cut=4 optimal_colourings=2 random_guess_mean=2.000\nk4        edges=6 max_cut=4 optimal_colourings=6 random_guess_mean=3.000\npentagon  edges=5 max_cut=4 optimal_colourings=10 random_guess_mean=2.500\nhouse     edges=6 max_cut=5 optimal_colourings=4 random_guess_mean=3.000\nhexagon   edges=6 max_cut=6 optimal_colourings=2 random_guess_mean=3.000\nprism     edges=9 max_cut=7 optimal_colourings=6 random_guess_mean=4.500" }],
      },
      {
        h: "The hexagon ratios at p = 1, 2 and 3",
        p: ["The second script simulates QAOA with plain NumPy: a phase e^(−iγC) on every bit string, then an RX(2β) rotation on every qubit. It first evaluates the p = 1 angles that the lab’s optimiser found, γ = 5π/4 and β = π/8, and then lets SciPy’s Nelder-Mead search from 20 random starts for each p. The results, 0.75, 0.8333 and 1.0, match the lab’s table and the 3/4 and 5/6 that Farhi and colleagues report for rings."],
        code: [{ title: "QAOA on the hexagon with NumPy and SciPy", code: `import numpy as np
from scipy.optimize import minimize

def ring(n):
    return [(i, (i + 1) % n) for i in range(n)]

def cut_values(n, edges):
    x = np.arange(2 ** n)
    bits = (x[:, None] >> np.arange(n)) & 1
    return sum((bits[:, a] != bits[:, b]).astype(float) for a, b in edges)

def expected_cut(n, edges, gammas, betas):
    c = cut_values(n, edges)
    psi = np.full(2 ** n, 2 ** (-n / 2), dtype=complex)
    rx = lambda b: np.array([[np.cos(b), -1j * np.sin(b)], [-1j * np.sin(b), np.cos(b)]])
    for g, b in zip(gammas, betas):
        psi = np.exp(-1j * g * c) * psi            # cost step e^(-i g C)
        u = rx(b)                                  # RX(2b) on every qubit
        psi = psi.reshape([2] * n)
        for q in range(n):
            axis = n - 1 - q
            psi = np.moveaxis(np.tensordot(u, psi, axes=([1], [axis])), 0, axis)
        psi = psi.reshape(-1)
    return float(np.sum(np.abs(psi) ** 2 * c))

n, edges = 6, ring(6)
print("p=1 at gamma=5*pi/4, beta=pi/8:", round(expected_cut(n, edges, [5 * np.pi / 4], [np.pi / 8]), 6))

rng = np.random.default_rng(7)
for p in (1, 2, 3):
    best = 0.0
    for _ in range(20):
        x0 = np.concatenate([rng.uniform(0, 2 * np.pi, p), rng.uniform(0, np.pi, p)])
        r = minimize(lambda x: -expected_cut(n, edges, x[:p], x[p:]), x0, method="Nelder-Mead",
                     options={"maxiter": 4000, "xatol": 1e-9, "fatol": 1e-12})
        best = max(best, -r.fun)
    print(f"hexagon p={p}: best expected cut {best:.4f}, ratio {best / 6:.4f}")`, note: "Output:\np=1 at gamma=5*pi/4, beta=pi/8: 4.5\nhexagon p=1: best expected cut 4.5000, ratio 0.7500\nhexagon p=2: best expected cut 5.0000, ratio 0.8333\nhexagon p=3: best expected cut 6.0000, ratio 1.0000" }],
      },
      {
        h: "The same circuit in Qiskit",
        p: ["The third script builds the p = 1 hexagon circuit from ordinary gates: Hadamards, one RZZ gate per edge and an RX on every qubit. Since the cut of an edge is (1 − Z·Z)/2, the cost phase e^(−iγC) equals RZZ(−γ) on each edge up to a global phase. Qiskit orders bits with qubit 0 on the right, so each key is reversed before the edges are checked. The expected cut is again 4.5, and the two most likely strings are the two alternating colourings, the hexagon’s two best answers."],
        code: [{ title: "Hexagon QAOA with Qiskit’s Statevector", code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

edges = [(i, (i + 1) % 6) for i in range(6)]
gamma, beta = 5 * np.pi / 4, np.pi / 8

qc = QuantumCircuit(6)
qc.h(range(6))
for a, b in edges:
    qc.rzz(-gamma, a, b)   # e^(-i gamma C) up to a global phase, with C = sum (1 - Z_a Z_b) / 2
qc.rx(2 * beta, range(6))

probs = Statevector(qc).probabilities_dict()
mean = sum(p * sum(k[::-1][a] != k[::-1][b] for a, b in edges) for k, p in probs.items())
print("Qiskit expected cut:", round(mean, 6))
print("Most likely bit strings:", [str(k) for k in sorted(probs, key=probs.get, reverse=True)[:2]])`, note: "Output:\nQiskit expected cut: 4.5\nMost likely bit strings: ['010101', '101010']" }],
      },
      {
        h: "Exact ground energies of the two chains",
        p: ["The fourth script builds both Hamiltonians as dense matrices from Pauli matrices and finds their lowest eigenvalue. The values are the dashed lines on the lab’s VQE tab. It also checks the two-qubit Ising formula −√(1 + 4h²) at three fields and the closed form −(3 + 2√3) for the four-qubit Heisenberg chain."],
        code: [{ title: "Exact diagonalisation with NumPy", code: `import numpy as np
from functools import reduce

I = np.eye(2); X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1])

def op(n, which):
    # which maps qubit -> Pauli; qubit 0 is the rightmost factor, as in Qiskit
    return reduce(np.kron, [which.get(q, I) for q in reversed(range(n))])

def ising(n, h):
    H = sum(-op(n, {i: Z, i + 1: Z}) for i in range(n - 1))
    return H + sum(-h * op(n, {i: X}) for i in range(n))

def heisenberg(n, delta):
    return sum(op(n, {i: X, i + 1: X}) + op(n, {i: Y, i + 1: Y}) + delta * op(n, {i: Z, i + 1: Z})
               for i in range(n - 1))

for n in (2, 3, 4):
    print(f"n={n}  Ising h=1: {np.linalg.eigvalsh(ising(n, 1.0))[0]:.6f}   "
          f"Heisenberg delta=1: {np.linalg.eigvalsh(heisenberg(n, 1.0))[0].real:.6f}")
for h in (0.5, 1.0, 1.5):
    print(f"two-qubit Ising h={h}: exact {np.linalg.eigvalsh(ising(2, h))[0]:.6f}, "
          f"-sqrt(1+4h^2) = {-np.sqrt(1 + 4 * h * h):.6f}")
print("-(3 + 2*sqrt(3)) =", round(-(3 + 2 * np.sqrt(3)), 6))`, note: "Output:\nn=2  Ising h=1: -2.236068   Heisenberg delta=1: -3.000000\nn=3  Ising h=1: -3.493959   Heisenberg delta=1: -4.000000\nn=4  Ising h=1: -4.758770   Heisenberg delta=1: -6.464102\ntwo-qubit Ising h=0.5: exact -1.414214, -sqrt(1+4h^2) = -1.414214\ntwo-qubit Ising h=1.0: exact -2.236068, -sqrt(1+4h^2) = -2.236068\ntwo-qubit Ising h=1.5: exact -3.162278, -sqrt(1+4h^2) = -3.162278\n-(3 + 2*sqrt(3)) = -6.464102" }],
      },
      {
        h: "The parameter-shift rule against a finite difference",
        p: ["The fifth script rebuilds the lab’s ansatz, RY layers separated by CNOT ladders, for three qubits and two layers. It computes the gradient of the Ising energy in two ways, with the shift rule at ±π/2 and with a central finite difference of step 10⁻⁶, at an arbitrary set of nine angles. The two agree to better than a billionth. The energy at those angles is well above the ground energy, as the variational principle requires."],
        code: [{ title: "Shift rule versus finite difference", code: `import numpy as np
from functools import reduce

I = np.eye(2); X = np.array([[0., 1.], [1., 0.]]); Z = np.diag([1., -1.])
n, layers = 3, 2

def op(which):
    return reduce(np.kron, [which.get(q, I) for q in reversed(range(n))])

H = sum(-op({i: Z, i + 1: Z}) for i in range(n - 1)) + sum(-op({i: X}) for i in range(n))

def ry(t):
    c, s = np.cos(t / 2), np.sin(t / 2)
    return np.array([[c, -s], [s, c]])

def cnot(control, target):
    d = 2 ** n
    U = np.zeros((d, d))
    for i in range(d):
        j = i ^ (1 << target) if (i >> control) & 1 else i
        U[j, i] = 1
    return U

def state(theta):
    v = np.zeros(2 ** n); v[0] = 1; k = 0
    for layer in range(layers + 1):
        v = op({q: ry(theta[k + q]) for q in range(n)}) @ v; k += n
        if layer < layers:
            for q in range(n - 1):
                v = cnot(q, q + 1) @ v
    return v

def energy(theta):
    v = state(theta)
    return v @ H @ v

theta = 0.3 + 0.17 * np.arange(n * (layers + 1))
shift = np.array([(energy(theta + np.pi / 2 * e) - energy(theta - np.pi / 2 * e)) / 2
                  for e in np.eye(len(theta))])
fd = np.array([(energy(theta + 1e-6 * e) - energy(theta - 1e-6 * e)) / 2e-6 for e in np.eye(len(theta))])
print("parameters:", len(theta))
print("largest difference, shift rule vs finite difference:", f"{np.max(np.abs(shift - fd)):.1e}")
print("energy at these angles:", round(energy(theta), 6), " exact ground:", round(np.linalg.eigvalsh(H)[0], 6))`, note: "Output:\nparameters: 9\nlargest difference, shift rule vs finite difference: 5.7e-10\nenergy at these angles: -2.344264  exact ground: -3.493959" }],
      },
      {
        h: "Memory for a full state vector",
        p: ["The last script repeats the memory table: 2ⁿ complex amplitudes at 16 bytes each, one double for the real part and one for the imaginary part."],
        code: [{ title: "State-vector memory", code: `for n in (10, 20, 30, 40, 50):
    b = 16 * 2 ** n
    for unit, size in (("PiB", 2 ** 50), ("TiB", 2 ** 40), ("GiB", 2 ** 30), ("MiB", 2 ** 20), ("KiB", 2 ** 10)):
        if b >= size:
            print(f"{n} qubits: 2^{n} amplitudes, {b // size} {unit}")
            break`, note: "Output:\n10 qubits: 2^10 amplitudes, 16 KiB\n20 qubits: 2^20 amplitudes, 16 MiB\n30 qubits: 2^30 amplitudes, 16 GiB\n40 qubits: 2^40 amplitudes, 16 TiB\n50 qubits: 2^50 amplitudes, 16 PiB" }],
      },
      {
        h: "What the scripts do not check",
        list: [
          "They do not check the lab’s VQE gradient-descent runs step by step. They check the exact energies those runs aim for and the gradient rule they use.",
          "They do not reproduce the lab’s random starts digit for digit, because SciPy’s Nelder-Mead and the lab’s own version differ in detail. The best values they reach are the same.",
          "Nothing here runs on quantum hardware, so none of it shows the effect of noise.",
        ],
      },
    ],
    tryIt: [{ label: "QAOA tab: hexagon, p = 1", href: "/vqe-qaoa-playground" }, { label: "Qiskit framework guide", href: "/frameworks/qiskit" }],
    faq: [
      { q: "Do I need a quantum computer to run these?", a: "No. Every script is an exact classical simulation of at most six qubits and runs on any laptop with Python." },
      { q: "Why does the Qiskit script use RZZ(−γ) and not RZZ(γ)?", a: "Qiskit’s RZZ(θ) is e^(−iθZZ/2). The cost of an edge is (1 − ZZ)/2, so e^(−iγ·cost) is e^(+iγZZ/2) times a global phase, which is RZZ(−γ)." },
      { q: "Why reverse the bit string in the Qiskit script?", a: "Qiskit prints qubit 0 as the rightmost character. Reversing the key puts qubit 0 first, so the edge list can index it directly." },
      { q: "Can I change the graph?", a: "Yes. Edit the edge list in the second or third script. Keep the number of nodes small, because the state has 2ⁿ entries." },
    ],
    related: ["qaoa-explained-layer-by-layer", "gradients-and-the-parameter-shift-rule"],
  },
  {
    slug: "what-the-papers-report-on-qaoa-and-vqe",
    title: "What the papers report on QAOA and VQE",
    summary: "The original QAOA and VQE papers, the barren plateau results, the gradient rule and the hardware experiments, summarised from the sources themselves.",
    minutes: 10,
    sections: [
      {
        h: "How to read this guide",
        p: ["Each part below summarises one source listed under References at the end of the page, using only what that source states. Where the lab can show the same effect on a small scale, the part says how. Where a claim is my own reading and not the paper’s, it says so."],
      },
      {
        h: "Farhi, Goldstone and Gutmann, 2014: the QAOA paper",
        p: ["The paper introduces a quantum algorithm for approximate solutions of combinatorial optimisation problems that depends on an integer p ≥ 1, with the approximation improving as p increases. It starts from the uniform superposition and alternates the operators e^(−iγC) and e^(−iβB), where B is the sum of σˣ on every bit.", "Two results are the ones most often quoted. For MaxCut on rings, the best ratios for p = 1 to 6 are 3/4, 5/6, 7/8, 9/10, 11/12 and 13/14, from which the authors conclude the pattern (2p + 1)/(2p + 2). For 3-regular graphs at p = 1, the worst-case ratio is 0.6924, found by counting isolated triangles and crossed squares in the graph and minimising numerically. The lab’s hexagon reproduces the first two ring values, and its two 3-regular graphs sit above the 0.6924 floor."],
      },
      {
        h: "Peruzzo et al., 2014: the first VQE",
        p: ["This paper turned the eigenvalue problem into a variational problem on the Rayleigh-Ritz quotient and split the work between a quantum processing unit, which computes the expectation value of the Hamiltonian, and a classical minimisation algorithm, which picks new state parameters. The quantum part was an integrated photonic chip able to prepare any two-qubit pure state. The molecule was He–H+, and the authors report that more than 96% of the experimental data are within chemical accuracy of the theoretical values. The appendix names gradient descent and the Nelder-Mead simplex method as examples of the classical minimiser."],
      },
      {
        h: "Kandala et al., 2017: the hardware-efficient ansatz",
        p: ["IBM’s team ran VQE on a superconducting processor with six fixed-frequency transmon qubits, for Hamiltonians with over a hundred Pauli terms. The trial state alternated arbitrary single-qubit Euler rotations with entangling blocks made of cross-resonance gates, the gates that are natural on their hardware, which is where the name hardware-efficient comes from. They found ground-state energies for H2, LiH and BeH2 on 2, 4 and 6 qubits, and for a four-qubit Heisenberg model on a square lattice in a magnetic field. The optimiser was SPSA, which estimates the gradient from two energy evaluations whatever the number of parameters.", "The paper gives the number of independent angles as N(3d + 2) in the main text and N(3d − 1) in the supplementary information, where N is the number of qubits and d the number of entangling blocks. The two counts differ, likely because they count the rotations at the start and end of the circuit differently, which is my reading and not the paper’s. The lab’s simpler ansatz has N(d + 1) angles, one RY per qubit per layer."],
      },
      {
        h: "McClean et al., 2018 and Cerezo et al., 2021: barren plateaus",
        p: ["McClean and colleagues showed that for random parameterised circuits the probability of a non-negligible gradient is exponentially small in the number of qubits, and that the variance of measurements falls exponentially as well. They linked this to the 2-design property of random circuits and verified it for one-dimensional random circuits of modest depth on even numbers of qubits from 2 to 24. They wrote that structured initial guesses or segment-by-segment pre-training must be studied if these ansätze are to work beyond a few qubits.", "Cerezo and colleagues showed that the choice of cost function changes the picture. Global cost functions give barren plateaus even when the circuit is shallow, while local cost functions give at worst a polynomially vanishing gradient for circuits of depth O(log n)."],
      },
      {
        h: "Schuld et al., 2018 and Mitarai et al., 2018: exact gradients",
        p: ["Schuld and colleagues show how to estimate gradients of measured expectation values with the same circuit that computes the cost. In many important cases, running the original circuit twice with one gate parameter shifted gives one component of the gradient exactly. Their Theorem 1 covers gates whose generator has two eigenvalues ±r, with a shift of π/(4r). They call this the parameter shift rule, credit Mitarai et al. with the earlier method, and note that near-term device errors can make finite differences impractical. Mitarai and colleagues’ paper, Quantum circuit learning, proposes a low-depth hybrid algorithm for machine learning that avoids high-depth circuits by optimising parameters iteratively."],
      },
      {
        h: "Bittel and Kliesch, 2021: training is NP-hard",
        p: ["This paper shows that the classical optimisation at the heart of variational algorithms is NP-hard, even for classically tractable systems made of only logarithmically many qubits, or of free fermions. In plain terms, a hard landscape is not a sign that the circuit is badly designed. Hardness can be built into the optimisation itself."],
      },
      {
        h: "Harrigan et al., 2021: QAOA on 23 qubits",
        p: ["Google’s team applied QAOA on the Sycamore processor to problems on the chip’s own planar wiring graph, to MaxCut on 3-regular graphs and to the Sherrington-Kirkpatrick model, with the largest instances on 23 qubits. For the hardware-native problems they report, for the first time, that performance increases with circuit depth. For the problems that needed compiling onto the chip, performance decreases with problem size. The extra gates that compilation adds bring extra noise, which the lab does not simulate."],
      },
      {
        h: "Preskill, 2018 and the 2021 review",
        p: ["Preskill’s paper defines NISQ technology and says that quantum computers with 50 to 100 qubits may surpass today’s classical computers on some tasks, but that noise will limit the size of circuits that run reliably. On whether QAOA or VQE will beat classical approximate methods, it says that nobody knows. The 2021 review by Cerezo et al. describes variational algorithms as perhaps the best hope for quantum advantage on near-term machines, and lists trainability, accuracy and efficiency as the challenges that remain."],
      },
      {
        h: "Goemans and Williamson, 1995: the classical yardstick",
        p: ["This paper gives a randomised algorithm for MaxCut based on semidefinite programming whose solutions always have an expected value of at least 0.87856 times the optimal value. It is the reason a QAOA ratio below about 0.88 on a given graph is not, by itself, evidence of usefulness."],
      },
      {
        h: "IBM’s QAOA tutorial and PennyLane’s gradient function",
        p: ["Two software sources show how the methods are used today. IBM’s Qiskit tutorial writes MaxCut as a cost Hamiltonian in which each edge contributes a ½ Z_i Z_j term plus a constant, builds the circuit with QAOAAnsatz, uses two layers and so four parameters in the small example, updates the parameters with COBYLA, and then scales the same workflow to a 100-node graph on hardware with one layer. PennyLane’s param_shift function applies the parameter-shift rule to every gate parameter, with a default two-term recipe of coefficients ±1/2 and shifts ±π/2, the same rule this lab uses."],
      },
    ],
    tryIt: [{ label: "QAOA tab", href: "/vqe-qaoa-playground" }, { label: "Research summaries", href: "/research" }],
    faq: [
      { q: "Which paper should I read first?", a: "Farhi et al. for QAOA and Peruzzo et al. for VQE, then the 2021 review by Cerezo et al. for the state of the field." },
      { q: "Are the experiments in these papers still the largest?", a: "This page reports only what these sources say. Newer experiments exist, so check a recent review before quoting a record." },
      { q: "Why do the Kandala parameter counts differ?", a: "The main text and the supplementary information give different formulas. Use the version that matches how you count the first and last rotation layers." },
    ],
    related: ["do-variational-algorithms-beat-classical-computers", "check-variational-algorithms-in-python"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
