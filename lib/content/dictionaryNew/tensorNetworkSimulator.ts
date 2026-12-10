import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and opt_einsum 3.4.0 on 9 Dec 2026.
export const tensorNetworkSimulator: DictionaryTerm = {
  slug: "tensor-network-simulator",
  term: "Tensor-Network Simulator",
  shortDefinition: "A classical simulator that writes a quantum circuit as a network of small tensors (one per gate, input and output) and contracts them pairwise to get amplitudes or expectation values, without ever storing the full 2ⁿ state. Its cost depends on the contraction width of the network rather than on the number of qubits, so shallow circuits on many qubits can be cheap.",
  category: "Software & Tools",
  definition: "Every gate in a circuit is a small array of numbers: a single-qubit gate is a 2 × 2 tensor with one input and one output index, a two-qubit gate is a 2 × 2 × 2 × 2 tensor. Wiring the gates together as in the circuit diagram gives a tensor network, and summing over all the shared indices (contracting the network) gives a number such as the amplitude ⟨x|C|0…0⟩. The order of pairwise contractions matters enormously. A good order keeps every intermediate tensor small; a bad one creates tensors as large as the full state vector or larger. Markov and Shi proved in 2005 that a circuit of T gates whose graph has treewidth d can be simulated in T^{O(1)} exp(O(d)) time, which is polynomial when d grows only logarithmically, as for log-depth circuits with nearest-neighbour gates. Gray and Kourtis later built 'hyper-optimised' path finders that search over methods and parameters, and estimated a speed-up of over 10,000× in simulating Google's Sycamore supremacy circuits compared with an earlier estimate. Tensor-network simulators are the main tool for checking claims of quantum advantage, because they can handle circuits too wide for state vectors.",
  technicalDefinition: "Represent the circuit as a graph G whose vertices are tensors and whose edges are indices of dimension w = 2. A contraction tree B (a rooted binary tree with the tensors as leaves) fixes the pairwise contraction order. Gray and Kourtis define the contraction width W as the largest number of index bits held by any intermediate tensor along B, so space scales as 2^W, and the contraction cost C as the sum of the sizes of all pairwise contractions, which sets time. Finding the tree minimising W relates to the treewidth of the network's line graph; Markov and Shi show the minimal cost is governed by the treewidth of the circuit graph and give T^{O(1)} exp[O(d)] time for treewidth d. Practical simulators use heuristics: greedy pairing, graph partitioning, and hyper-optimisation over these with randomised restarts. Sampling many bit strings, or computing many amplitudes, uses slicing (fixing some indices and summing the results) to trade time for memory.",
  analogy: "Assembling a jigsaw puzzle by merging pieces into clusters. If you always merge pieces that share many edges, the clusters stay compact and easy to handle. If you merge carelessly, you end up holding enormous, awkward clusters with many loose edges. The final picture is the same; the effort is wildly different.",
  useCases: [
    "Computing single amplitudes of circuits too wide for a state vector, for cross-entropy benchmarking",
    "Testing claims of quantum supremacy by estimating classical simulation cost",
    "Evaluating expectation values in shallow variational circuits such as QAOA",
    "Weighted model counting and other problems that map to tensor contraction, as tested by Gray and Kourtis",
  ],
  relatedTerms: [
    { slug: "state-vector-simulator", term: "State-Vector Simulator" },
    { slug: "matrix-product-state", term: "Matrix Product State" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
    { slug: "cross-entropy-benchmarking", term: "Cross-Entropy Benchmarking" },
    { slug: "tensor-product", term: "Tensor Product" },
    { slug: "qaoa", term: "QAOA" },
  ],
  misconceptions: [
    "Tensor networks do not make every circuit easy. Our depth scan shows the contraction width climbing to 39 for a 40-qubit, depth-32 circuit, which is essentially the cost of the full state vector.",
    "The cost is not fixed by the circuit alone. The same network contracted in a different order can differ by many orders of magnitude, which is why Gray and Kourtis focus on path finding.",
    "A single amplitude is not a sample. To sample bit strings like hardware, many amplitudes or marginal probabilities must be computed.",
    "Matrix product states and tensor-network circuit simulators are related but not the same. An MPS is one specific tensor network for a state; a circuit simulator may contract any network shape.",
  ],
  comparison: [
    "Tensor network vs state vector: memory 2^W versus 2ⁿ; for shallow circuits W can be far below n, but for deep random circuits W approaches n.",
    "Tensor network vs stabilizer simulator: tensor networks handle any gate; stabilizer simulators handle only Clifford gates but in polynomial time regardless of depth.",
    "Greedy vs hyper-optimised paths: greedy is fast to find; Gray and Kourtis report hyper-optimised paths often many orders of magnitude cheaper on irregular networks.",
    "Single amplitude vs full output: a state vector gives all 2ⁿ amplitudes at once; a tensor network gives one (or a batch) per contraction.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Complexity (Markov and Shi)", value: "T^{O(1)} exp[O(d)] for T gates and treewidth d; polynomial if d = O(log T)" },
    { label: "Width and cost", value: "Space ∝ 2^W, time ∝ contraction cost C (Gray and Kourtis)" },
    { label: "Sycamore estimate", value: "Over 10,000× speed-up versus an earlier estimate (Gray and Kourtis)" },
    { label: "Memory scale", value: "A single-precision complex tensor of 2²⁷ entries is 1 GB (Gray and Kourtis)" },
    { label: "Our 40-qubit test", value: "Depth 4: width 4; depth 32: width 39 (greedy paths, QuantumAtlas run)" },
  ],
  article: [
    {
      h: "From circuit to network",
      p: [
        "Draw the circuit, then forget that time flows left to right. Each wire segment between two gates is an index that runs over 0 and 1. The input |0⟩ on each qubit is a vector (1, 0), each two-qubit gate is a four-index tensor, and the output bit string x contributes a vector on each final wire. The amplitude ⟨x|C|0…0⟩ is the sum, over every assignment of every internal index, of the product of all tensor entries: Feynman's sum over paths, organised as a network.",
        "Doing that sum naively costs 2^(number of internal indices). Contracting pairwise avoids this: merge two tensors, sum over their shared indices, and replace them by the result. Gray and Kourtis call the largest number of open index bits on any intermediate tensor the contraction width W; memory scales as 2^W and time as the total contraction cost C.",
        "We checked this with opt_einsum (3.4.0), the library Gray and Kourtis's optimisers plug into. For 12- and 20-qubit circuits of random two-qubit gates on a line, the contracted amplitude matched our state-vector simulator exactly. For 40 and 100 qubits at depth 4, the greedy path never held a tensor larger than 2⁴ = 16 entries, and each amplitude took about 0.01 s, while a 40-qubit state vector would need 16 TiB.",
      ],
      formula: [
        "⟨x|C|0…0⟩ = Σ over internal indices of ∏ (tensor entries)",
        "Memory ∝ 2^W,  time ∝ C",
        "Markov–Shi: time T^{O(1)} · exp[O(d)]",
      ],
    },
    {
      h: "Depth is what hurts",
      p: [
        "Markov and Shi's theorem explains when contraction is cheap: when the circuit graph is close to a tree. Log-depth circuits whose gates act on nearby qubits have small treewidth, so they can be simulated in polynomial time. The flip side is their remark that any polynomial-size circuit computing something classically hard must have more than logarithmic treewidth.",
        "Our depth scan on 40 qubits shows the transition. Width grew from 4 at depth 4 to 7, 15 and 24 at depths 8, 16 and 24, and reached 39 at depth 32, when light cones from every qubit overlap and the network is no longer tree-like. The cost rose from 6.7 × 10³ to 6.4 × 10¹⁶ operations.",
        "Gray and Kourtis give a sense of scale: a single-precision complex tensor of 2²⁷ entries takes 1 GB, a consumer GPU at a few teraflops reaches C ≈ 10¹⁵ in an hour, and the Summit supercomputer's few petabytes correspond very roughly to W ≈ 47.",
      ],
      table: {
        head: ["Depth (40 qubits, line)", "Gates", "Width W", "Cost C"],
        rows: [
          ["4", "78", "4", "6.7 × 10³"],
          ["8", "156", "7", "1.2 × 10⁵"],
          ["16", "312", "15", "6.5 × 10⁷"],
          ["24", "468", "24", "1.3 × 10¹¹"],
          ["32", "624", "39", "6.4 × 10¹⁶"],
        ],
        caption: "QuantumAtlas run with opt_einsum 3.4.0, greedy path, random two-qubit gates in a brickwork pattern, 9 December 2026. A better path finder would lower some of these numbers.",
      },
    },
    {
      h: "Hyper-optimised contraction",
      p: [
        "Finding the best contraction tree is itself a hard problem. Gray and Kourtis's approach is to run many randomised path finders, including greedy heuristics with tunable parameters and graph-partitioning methods, and to tune both the method and its parameters by optimisation, keeping the cheapest path found. They also simplify the network before contraction.",
        "They tested this on random regular graphs, on networks from quantum approximate optimisation and weighted model counting, and on Google's Bristlecone and Sycamore random circuits. On general networks the gain over established methods was often many orders of magnitude; on planar structures the margin was narrower. For Sycamore they estimate more than 10,000× faster simulation than the estimate in the paper they compare with.",
        "This kind of progress is why claims of quantum supremacy are moving targets: the classical side improves as path finding and slicing improve.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "An amplitude of a 100-qubit circuit on a laptop",
      setup: "QuantumAtlas run: 100 qubits in a line, depth 4 brickwork of random two-qubit unitaries (198 gates), amplitude of |0…0⟩, opt_einsum greedy path.",
      steps: [
        "Largest intermediate tensor: 2⁴ = 16 entries.",
        "Contraction cost: 1.7 × 10⁴ operations; wall time about 0.012 s.",
        "Result: |amplitude|² = 2.2 × 10⁻³².",
        "A state vector for 100 qubits would need 16 × 2¹⁰⁰ bytes, about 2 × 10³¹ bytes.",
      ],
      result: "For shallow 1D circuits, width stays constant as qubits are added. QuantumAtlas run.",
    },
    {
      title: "Checking the contraction against a state vector",
      setup: "QuantumAtlas run: 20 qubits, depth 10, same gate pattern.",
      steps: [
        "State-vector simulation: apply all gates to |0…0⟩ and read the |0…0⟩ amplitude.",
        "Tensor-network contraction of the same network with both ends fixed to 0.",
        "The two complex numbers agree to numerical precision.",
        "The tensor-network path had width 9, so its largest tensor was 2⁹ = 512 entries versus 2²⁰ for the state vector.",
      ],
      result: "Same answer, much smaller memory footprint for a moderately deep circuit. QuantumAtlas run.",
    },
    {
      title: "How large a width fits on a GPU?",
      setup: "QuantumAtlas calculation from Gray and Kourtis's figure: 2²⁷ single-precision complex entries = 1 GB.",
      steps: [
        "Each extra unit of width doubles memory.",
        "A 16 GB GPU: 2²⁷ × 16 = 2³¹, so W ≈ 31 fits, if only one such tensor is held at once.",
        "A 24 GB GPU gives W ≈ 31.6, still 31 in practice.",
        "Larger widths need slicing: fix s indices, contract 2ˢ smaller networks of width W − s, and add the results.",
      ],
      result: "Slicing trades a factor 2ˢ in time for a factor 2ˢ in memory. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What does the contraction width W control?",
      a: "Memory: the largest intermediate tensor has about 2^W entries.",
    },
    {
      q: "According to Markov and Shi, when is tensor contraction polynomial time?",
      a: "When the circuit graph's treewidth d is O(log T) for T gates, since the cost is T^{O(1)} exp[O(d)].",
    },
    {
      q: "Why does depth matter more than qubit count for these simulators?",
      a: "Deeper circuits connect more qubits through overlapping light cones, increasing treewidth and contraction width.",
    },
    {
      q: "If a contraction needs W = 40 but you can afford W = 32, how many sliced subproblems are needed?",
      a: "Slice 8 indices: 2⁸ = 256 subproblems, each of width 32.",
    },
    {
      q: "What speed-up did Gray and Kourtis estimate for Sycamore circuits?",
      a: "Over 10,000× compared with the estimate they cite.",
    },
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: matrix product state", href: "/dictionary/matrix-product-state" },
    { label: "Dictionary: state-vector simulator", href: "/dictionary/state-vector-simulator" },
  ],
  sources: [
    {
      label: "Markov and Shi, Simulating quantum computation by contracting tensor networks, arXiv:quant-ph/0511069",
      note: "arXiv abstract page and PDF opened 9 December 2026. Treewidth theorem, log-depth nearest-neighbour corollary, super-logarithmic treewidth remark.",
      href: "https://arxiv.org/abs/quant-ph/0511069",
    },
    {
      label: "Gray and Kourtis, Hyper-optimized tensor network contraction, arXiv:2002.01935",
      note: "arXiv abstract page and PDF opened 9 December 2026. Width and cost definitions, hyper-optimisation, Sycamore speed-up estimate, GPU and Summit scale.",
      href: "https://arxiv.org/abs/2002.01935",
    },
    {
      label: "Suzuki et al., Qulacs, arXiv:2011.13524",
      note: "arXiv abstract page and PDF opened 9 December 2026. Tensor-network simulators suited to low depth and many qubits.",
      href: "https://arxiv.org/abs/2011.13524",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Random brickwork circuits contracted with opt_einsum 3.4.0 and checked against a NumPy state vector on 9 December 2026.",
    },
  ],
};
