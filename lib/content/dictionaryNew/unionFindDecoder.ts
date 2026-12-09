import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const unionFindDecoder: DictionaryTerm = {
  slug: "union-find-decoder",
  term: "Union-Find Decoder",
  shortDefinition: "A fast decoder for surface-type codes that grows clusters around syndrome defects until every cluster can be explained on its own, then picks a correction inside each cluster; it runs in almost linear time and handles erasures naturally.",
  category: "Error Correction",
  definition: "Matching decoders search globally for the best pairing of defects. The union-find decoder takes a more local and much cheaper route. It draws a small region around every defect and lets the regions grow step by step. When two regions touch, they merge into one cluster. A cluster stops growing once it contains an even number of defects, or touches a boundary, because then the errors inside it can be explained without reference to anything outside. Finally, the decoder picks a correction within each cluster with a simple 'peeling' procedure, like pulling leaves off a tree. Bookkeeping of which region belongs to which cluster is done with the union-find data structure from computer science, which is where the name comes from and why it is so fast. The price is a slightly lower threshold than matching. The benefit is speed and simplicity, which matter because a decoder must keep pace with the hardware.",
  technicalDefinition: "Given the decoding graph (checks as vertices, possible faults as edges) and the set of defect vertices, the algorithm (Delfosse and Nickerson) initialises one cluster per defect. In each growth step every cluster with odd defect parity and no boundary vertex grows by half an edge along each of its boundary edges; fully grown edges join their endpoint clusters, with clusters stored in a union-find (disjoint-set) structure using union by size and path compression. Growth stops when all clusters are even or touch a boundary. The erasure ('peeling') decoder then finds a correction supported on each cluster's spanning forest, processing leaves inward. Erased qubits are added to clusters at the start, so the same algorithm corrects erasures, Pauli errors and mixtures. The paper reports worst-case complexity O(n α(n)), with α the inverse Ackermann function, optimal correction of up to (d − 1)/2 errors and up to d − 1 erasures, and toric-code thresholds of 9.9% (perfect syndromes) and 2.6% (faulty syndromes).",
  analogy: "Ink drops on blotting paper. Each spot spreads until it merges with a neighbour into a blot that makes sense on its own. You then clean each blot separately, without looking at the rest of the sheet.",
  useCases: [
    "Real-time decoding where latency matters more than the last bit of accuracy",
    "Decoding mixtures of erasures and Pauli errors",
    "Hardware (FPGA or ASIC) decoders, thanks to its simple local operations",
    "Fast first-pass decoding before a slower, more accurate stage",
  ],
  relatedTerms: [
    { slug: "minimum-weight-perfect-matching", term: "Minimum-Weight Perfect Matching" },
    { slug: "decoder", term: "Decoder" },
    { slug: "erasure-error", term: "Erasure Error" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "toric-code", term: "Toric Code" },
    { slug: "code-distance", term: "Code Distance" },
  ],
  misconceptions: [
    "Union-find does not compute a minimum-weight matching. It often agrees with one, but it can return a heavier correction in two or more dimensions.",
    "'Almost linear' does not mean 'instant'. Constant factors, memory access and the volume of space-time data still matter for real-time use.",
    "The name does not describe the physics. Union-find is a general data structure for merging sets that the decoder uses for bookkeeping.",
    "It is not limited to erasures. Erasures are the special case where no growth is needed, but the decoder also corrects unknown Pauli errors.",
  ],
  comparison: [
    "Union-find versus MWPM: union-find is faster and simpler; matching is slightly more accurate (higher threshold).",
    "Union-find versus peeling decoder: the peeling decoder handles only erasures; union-find first grows clusters so that Pauli errors can be treated like erasures.",
    "Union-find versus lookup tables: lookup tables only scale to small codes; union-find scales to any size.",
    "Union-find versus belief propagation: belief propagation suits qLDPC codes; union-find is designed for surface-like codes where each fault flips at most two checks.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Complexity", value: "O(n α(n)), α(n) ≤ 3 in practice (Delfosse–Nickerson)" },
    { label: "Toric-code thresholds", value: "9.9% perfect syndromes, 2.6% faulty syndromes (reported)" },
    { label: "Corrects", value: "Up to (d − 1)/2 errors, up to d − 1 erasures" },
    { label: "Two stages", value: "Cluster growth, then peeling" },
  ],
  article: [
    {
      h: "Grow, merge, peel",
      p: [
        "The key observation is that erasures are easy. If you know which qubits might be wrong, you only need any correction supported on those qubits that clears the syndrome, and the peeling decoder finds one in linear time. Union-find turns the harder problem, unknown Pauli errors, into this easy one. By growing clusters around defects until each cluster has even parity, it produces a set of 'suspicious' qubits that can explain the syndrome. It then treats them as if they were erased and peels.",
        "Growing in half-edge steps keeps the growth symmetric, so two defects separated by k edges merge after about k/2 rounds, just as a matching decoder would pair nearby defects. Clusters with even parity stop growing, so isolated pairs of defects do not swell into large regions. Odd clusters keep growing until they meet another odd cluster or a boundary.",
      ],
      formula: [
        "Cluster C is active  ⇔  |defects in C| is odd and C has no boundary vertex",
        "Each active cluster grows by ½ edge per step along its boundary",
        "Run time: O(n α(n)), α = inverse Ackermann function",
      ],
    },
    {
      h: "Union-find versus minimum-weight decoding on a repetition code",
      table: {
        head: ["Data qubits d", "p = 5%", "p = 10%", "p = 20%"],
        rows: [
          ["5", "1.2 × 10⁻³", "8.7 × 10⁻³", "5.9 × 10⁻²"],
          ["9", "7.5 × 10⁻⁵", "8.3 × 10⁻⁴", "2.0 × 10⁻²"],
          ["15", "0 seen", "2.5 × 10⁻⁵", "3.8 × 10⁻³"],
        ],
        caption: "QuantumAtlas simulation (NumPy, 40,000 samples per point, perfect syndromes, seed 2026). Union-find and minimum-weight decoding gave identical corrections on every sample.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Tracing the decoder by hand",
      setup: "A repetition code has 9 data qubits (0–8) and 8 checks (check i compares qubits i and i + 1), with boundaries beyond qubits 0 and 8. Bit flips hit qubits 2, 3 and 7.",
      steps: [
        "Defects: check 1 (qubits 1, 2), check 3 (qubits 3, 4), check 6 (qubits 6, 7), check 7 (qubits 7, 8); check 2 sees two flips and stays quiet",
        "Round 1: every cluster grows half an edge. Clusters at checks 6 and 7 meet on qubit 7 and merge; two defects, so the merged cluster is even and stops",
        "Round 2: clusters at checks 1 and 3 each finish their edges to check 2, meet there and merge into an even cluster covering qubits 1–4",
        "Peeling: in the first cluster, the path from check 1 to check 3 runs through qubits 2 and 3; in the second, qubit 7",
      ],
      result: "Correction {2, 3, 7} equals the actual error, found after two growth rounds and one pass of peeling. A matching decoder gives the same answer here.",
    },
    {
      title: "Accuracy on a repetition code",
      setup: "Simulate union-find and minimum-weight decoding on repetition codes of 5, 9 and 15 qubits, at bit-flip rates of 5%, 10% and 20% with perfect syndromes. (QuantumAtlas simulation, 40,000 samples per point.)",
      steps: [
        "At d = 5 and p = 10% the failure rate is 8.7 × 10⁻³ for both (the exact value for majority voting is 8.56 × 10⁻³)",
        "At d = 15 and p = 10% both fail on 1 sample in 40,000",
        "On every one of the 360,000 samples the two decoders returned the same correction",
      ],
      result: "On a line, growing clusters reproduces minimum-weight decoding exactly in this test. Differences appear in two and three dimensions, where clusters can merge in ways a global optimiser would avoid; the reported toric-code threshold of 9.9% is the cost of that locality.",
    },
    {
      title: "Erasures need no growth",
      setup: "A repetition code with 5 data qubits loses qubits 1 and 2 (erased and replaced by random bits). Qubit 1 happens to come back flipped; qubit 2 does not. Decode.",
      steps: [
        "Defects: checks 0 (qubits 0, 1) and 1 (qubits 1, 2)",
        "The erased qubits form one cluster: edges qubit 1 (check 0–check 1) and qubit 2 (check 1–check 2); no growth needed",
        "Peel: check 2 is a leaf without a defect, so drop qubit 2's edge; check 1 has a defect, so flip qubit 1 and toggle check 0",
        "All defects cleared with correction {1}",
      ],
      result: "With known error locations the decoder finishes in one pass. The paper proves it corrects any d − 1 erasures; here d = 5, so up to 4 lost qubits would still be fine.",
    },
    {
      title: "The time budget",
      setup: "A distance-25 rotated surface code has 625 data qubits and 624 checks, measured every 1 µs. Estimate the work per round for union-find.",
      steps: [
        "About 1,250 new vertices enter the space-time decoding graph every round",
        "With α(n) ≤ 3, union-find needs a few operations per vertex: roughly 4,000 simple operations per round",
        "At 1 µs per round, a strictly serial decoder has about 250 ps per operation",
        "Splitting the lattice into regions handled in parallel relaxes this: 16 parallel units would each have about 4 ns per operation",
      ],
      result: "Even an almost-linear algorithm is tight at microsecond cycle times, which is why real-time decoders run on parallel, dedicated hardware. A decoder slower than the syndrome stream builds an ever-growing backlog, so linear scaling is a requirement, not a luxury.",
    },
  ],
  practice: [
    { q: "When does a cluster stop growing?", a: "When it has an even number of defects or touches a boundary." },
    { q: "What data structure gives the decoder its name?", a: "The union-find (disjoint-set) structure." },
    { q: "How many erasures can it correct at distance d?", a: "Up to d − 1." },
    { q: "Reported toric-code threshold with perfect syndromes?", a: "9.9%." },
    { q: "What is the second stage after growth?", a: "Peeling: choosing a correction on each cluster's spanning forest." },
    { q: "Why grow in half-edge steps?", a: "So two clusters approaching each other meet in the middle, keeping growth symmetric." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
    { label: "Dictionary: repetition code", href: "/dictionary/repetition-code" },
  ],
  sources: [
    { label: "N. Delfosse and N. H. Nickerson, “Almost-linear time decoding algorithm for topological codes”, Quantum 5, 595 (2021)", note: "arXiv abstract page opened 9 December 2026. Source of the complexity, distance guarantees and 9.9% / 2.6% thresholds.", href: "https://arxiv.org/abs/1709.06218" },
    { label: "D. S. Wang, A. G. Fowler, A. M. Stephens and L. C. L. Hollenberg, “Threshold error rates for the toric and surface codes”, Quant. Inf. Comput. 10, 456 (2010)", note: "arXiv abstract page opened 9 December 2026. Matching-based baseline.", href: "https://arxiv.org/abs/0905.0531" },
    { label: "QuantumAtlas simulation", note: "Union-find and minimum-weight decoders on repetition codes, NumPy, 40,000 samples per point, seed 2026, run 9 December 2026." },
  ],
};
