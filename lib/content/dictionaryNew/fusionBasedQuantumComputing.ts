import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fusionBasedQuantumComputing: DictionaryTerm = {
  slug: "fusion-based-quantum-computing",
  term: "Fusion-Based Quantum Computing (FBQC)",
  shortDefinition: "A model of universal, fault-tolerant quantum computing in which small entangled 'resource states' of fixed size are made over and over, and then joined by two-qubit entangling measurements called fusions. The pattern of fusions forms an error-correcting code, so failed fusions and lost photons are handled as errors the code can correct.",
  category: "Hardware & Errors",
  definition: "Fusion-based quantum computing (FBQC) was introduced by Bartolucci and co-authors as a way to organise a quantum computer around the operations photonic hardware does natively. Instead of storing qubits and applying a long sequence of gates to them, a FBQC machine contains many identical resource-state generators. Each one produces, on every clock cycle, a small entangled state of a fixed number of qubits, for example four or six. Those qubits travel a short distance and are then measured in pairs by fusions: Bell-basis measurements that consume the two qubits and, in doing so, stitch their resource states together into one large entangled structure. The outcomes of all the fusions, combined, give the parity checks of a topological error-correcting code, and the computation is steered by changing some of the measurements. Each physical qubit lives only briefly, from creation to fusion, which suits photons, since they cannot be stored for long. Linear-optical fusions fail with a known probability even when the hardware is perfect, and photons can be lost; in FBQC both appear simply as missing or erased measurement outcomes, which the code is designed to tolerate up to a threshold.",
  technicalDefinition: "A fusion on dual-rail qubits measures the two-qubit Pauli operators X₁X₂ and Z₁Z₂. Bartolucci et al. distinguish three outcomes. Success (probability 1 − p_fail) returns both outcomes. Failure returns separable Z measurements, from which Z₁Z₂ can still be recovered, so it acts like a Bell measurement with the X₁X₂ outcome erased. Erasure, caused by photon loss, returns neither. The simplest type-II fusion uses two beam splitters and four detectors and fails with probability 1/2; with an extra Bell pair it can be 'boosted' to 1/4, and in their model p_fail = 1/2ⁿ uses 2ⁿ − 2 extra photons. Fusion networks are built so that fusion outcomes multiply into the stabilisers of a 3D topological code. Under a hardware-agnostic model, the paper's '6-ring' network has marginal thresholds of 11.98% erasure and 1.07% Pauli error per fusion measurement, and the '4-star' network 6.90% and 0.75%.",
  analogy: "Picture a factory that makes identical small knitted squares nonstop, and a machine that stitches neighbouring squares together into a giant blanket as they come off the line. Some stitches fail and some squares get dropped, but the stitching pattern is designed so that the blanket still holds together as long as the failures stay below a certain rate. The blanket is the entangled state, the stitches are fusions and the pattern is the error-correcting code.",
  useCases: [
    "Architecture for photonic fault-tolerant quantum computers",
    "Using probabilistic linear-optical Bell measurements without making them near-deterministic first",
    "Modular hardware made of many identical resource-state generators",
    "Studying erasure-tolerant topological codes",
  ],
  relatedTerms: [
    { slug: "linear-optical-quantum-computing", term: "Linear Optical Quantum Computing" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "cluster-state", term: "Cluster State" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "erasure-error", term: "Erasure Error" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
  ],
  misconceptions: [
    "FBQC is not limited to photons. Bartolucci et al. note it applies wherever multi-qubit projective measurements are native, including continuous-variable photonics and anyonic charge measurements in topological systems.",
    "A failed fusion is not a wasted fusion. In the linear-optical case it still yields the Z₁Z₂ outcome, which the code can use.",
    "FBQC does not build one huge cluster state up front. Resource states are created and consumed continuously, so each qubit only needs to survive a short, fixed number of steps.",
    "More boosting is not always better: each level adds photons, and each extra photon is another chance of loss (Bartolucci et al. find an optimum at intermediate p_fail).",
  ],
  comparison: [
    "Measurement-based computing on a pre-built cluster: the full cluster must exist before computing; FBQC never builds it all at once.",
    "Circuit model: qubits are stored and gated repeatedly; in FBQC each physical qubit sees an extremely low depth of operations (Bartolucci et al.).",
    "KLM-style LOQC: makes gates near-deterministic first; FBQC lets the code absorb fusion failure directly.",
    "Ballistic FBQC scheme: the paper reports a 43.2% fusion-failure threshold for its ballistic scheme versus 14.9% previously reported.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Resource states", value: "Small, fixed size, typically O(10) qubits; examples: 4-star (4-qubit GHZ) and 6-ring" },
    { label: "Fusion failure", value: "50% for the basic linear-optical fusion; 25% when boosted with one Bell pair" },
    { label: "6-ring thresholds", value: "11.98% erasure, 1.07% Pauli error per fusion measurement (hardware-agnostic model)" },
    { label: "4-star thresholds", value: "6.90% erasure, 0.75% Pauli error" },
    { label: "Photon loss", value: "A (2,2)-Shor encoded 6-ring scheme tolerates 10.4% probability of photon loss per fusion" },
  ],
  article: [
    {
      h: "Resource states and fusions",
      p: [
        "Bartolucci et al. define two primitive operations: making a resource state and fusing two qubits. A resource-state generator repeatedly outputs copies of one small entangled state on a clock cycle. The size of the state does not depend on how large the computation is; the paper typically considers states of order ten qubits. Its two worked examples use a four-qubit GHZ state, drawn as a '4-star' graph, and a six-qubit ring.",
        "Qubits from neighbouring resource states, created at different places or at different clock cycles, are routed to fusion measurements. The paper shows how a 1D row of generators, with some qubits delayed by one clock cycle, can build a 2D fusion network, and similarly a 2D array can build the 3D network needed for fault tolerance. Large-scale entanglement exists only as the correlations among fusion outcomes, never as one stored state.",
      ],
    },
    {
      h: "Three fusion outcomes",
      p: [
        "In a linear-optical Bell fusion of two dual-rail qubits all four modes are measured. Success gives both intended outcomes, X₁X₂ and Z₁Z₂. Failure, which happens even with perfect components, gives single-qubit Z measurements instead; their product is still Z₁Z₂, so failure looks like a Bell measurement with one outcome erased. If a photon was lost before the fusion, neither outcome is obtained: an erasure. Because the hardware knows which happened, all three are heralded.",
        "The simplest fusion fails half the time. An additional Bell pair boosts it to a 25% failure rate, and the paper's model uses 2ⁿ − 2 extra photons to reach p_fail = 1/2ⁿ. Every additional photon is another chance of loss, which is why the paper finds an optimum level of boosting rather than 'as much as possible'.",
      ],
      formula: ["fusion measures X₁X₂ and Z₁Z₂", "p_fail = 1/2ⁿ with 2ⁿ − 2 extra photons (Bartolucci et al. model)", "P(no photon lost in fusion) = (1 − p_loss)^(2ⁿ)"],
    },
    {
      h: "Thresholds",
      p: [
        "Under a hardware-agnostic model where each fusion measurement is erased with probability p_erasure and flipped with probability p_error, the 6-ring network corrects erasures up to 11.98% and errors up to 1.07% (each with the other set to zero), while the 4-star network reaches 6.90% and 0.75%. Inside the threshold surface, logical errors are suppressed exponentially with the size of the network.",
        "Under a linear-optical model with fusion failure and photon loss, an encoded version of the 6-ring network tolerates a 10.4% chance of a photon loss in each fusion. A ballistic scheme in the paper tolerates 43.2% fusion failure, against 14.9% in earlier work the paper cites.",
      ],
      table: {
        head: ["Network", "Erasure threshold", "Pauli-error threshold", "Note"],
        rows: [
          ["4-star", "6.90%", "0.75%", "4-qubit GHZ resource state"],
          ["6-ring", "11.98%", "1.07%", "6-qubit ring resource state"],
          ["(2,2)-Shor encoded 6-ring", "—", "—", "10.4% photon loss per fusion (linear-optical model)"],
        ],
        caption: "Marginal thresholds as reported by Bartolucci et al. (arXiv:2101.09310).",
      },
    },
    {
      h: "Why the architecture suits photons",
      p: [
        "The paper lists the architectural benefits: hardware made of many identical modules, an extremely low depth of operations on each physical qubit, and reduced classical processing. For photons, low depth matters because every component a photon passes through adds loss, and photons cannot wait for long in a memory. FBQC asks each photon to be created, travel a short fixed path, and be measured.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Boosting versus loss",
      setup: "Using the paper's model, boosting to p_fail = 1/2ⁿ needs 2ⁿ photons in the fusion. With per-photon loss p_loss = 1%, 2% and 5%, what is the probability that no photon in the fusion is lost?",
      steps: [
        "n = 1 (2 photons, p_fail = 0.5): 0.980 / 0.960 / 0.903.",
        "n = 2 (4 photons, p_fail = 0.25): 0.961 / 0.922 / 0.815.",
        "n = 3 (8 photons, p_fail = 0.125): 0.923 / 0.851 / 0.663.",
        "n = 4 (16 photons, p_fail = 0.0625): 0.852 / 0.724 / 0.440.",
      ],
      result: "At 5% loss, going from n = 2 to n = 4 cuts the no-loss probability from 0.81 to 0.44 while only cutting failure from 25% to 6%. This is the trade-off behind the paper's optimum boosting level. QuantumAtlas arithmetic.",
    },
    {
      title: "What does 10.4% loss per fusion mean per photon?",
      setup: "If a fusion fails to an erasure whenever any of its k photons is lost, the per-photon loss p satisfies 1 − (1 − p)^k = 0.104. Solve for k = 2, 4 and 8.",
      steps: [
        "k = 2: p = 5.3%.",
        "k = 4: p = 2.7%.",
        "k = 8: p = 1.4%.",
      ],
      result: "The per-photon loss budget, from source to detector, is a few per cent. This simple model is a QuantumAtlas illustration; the paper's own analysis also counts loss in resource-state generation.",
    },
    {
      title: "Erasures are easier than errors",
      setup: "Compare the 6-ring network's two marginal thresholds.",
      steps: [
        "Erasure threshold: 11.98%.",
        "Pauli-error threshold: 1.07%.",
        "Ratio: 11.98 / 1.07 ≈ 11.",
      ],
      result: "The code tolerates about eleven times more heralded erasures than unheralded flips, which is why converting faults into heralded ones is worth so much. QuantumAtlas arithmetic.",
    },
    {
      title: "Chance that a group of fusions all succeed",
      setup: "With p_fail = 0.25, what fraction of groups of six fusions have no failure? Why does FBQC not need this to be high?",
      steps: [
        "0.75⁶ = 0.178.",
        "In FBQC a failure is a partial erasure that the code absorbs, as long as the overall rate is below threshold.",
      ],
      result: "Only 18% of six-fusion groups are failure-free, yet the scheme can still work, because failure is treated as an erasure rather than a fatal event. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What are the two primitive operations of FBQC?", a: "Generating small fixed-size resource states, and fusion measurements that consume pairs of qubits from different resource states." },
    { q: "What does a failed linear-optical fusion still provide?", a: "The Z₁Z₂ outcome, from the product of the two single-qubit Z measurements." },
    { q: "Using the paper's model, how many extra photons give p_fail = 1/8?", a: "n = 3, so 2³ − 2 = 6 extra photons." },
    { q: "Which network has the larger erasure threshold, 4-star or 6-ring?", a: "6-ring: 11.98% versus 6.90%." },
    { q: "Why is low depth per qubit valuable for photons?", a: "Every extra component or wait adds loss, and photons cannot be stored for long; FBQC measures each photon soon after it is created." },
  ],
  tryIt: [
    { label: "Guide: fusion and measurement-based photonic computing", href: "/photonic-lab/fusion-and-measurement-based-photonic-computing" },
    { label: "Guide: loss, heralding and resource costs", href: "/photonic-lab/loss-heralding-and-resource-costs" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
  ],
  sources: [
    { label: "S. Bartolucci et al., “Fusion-based quantum computation” (arXiv:2101.09310)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the model, fusion outcomes, boosting, thresholds and architecture claims.", href: "https://arxiv.org/abs/2101.09310" },
    { label: "D. E. Browne and T. Rudolph, “Resource-efficient linear optical quantum computation”, Phys. Rev. Lett. 95, 010501 (2005)", note: "arXiv abstract page and PDF opened 9 December 2026. Origin of type-I and type-II fusion.", href: "https://arxiv.org/abs/quant-ph/0405157" },
    { label: "QuantumAtlas calculation", note: "Loss-versus-boosting table, per-photon loss budgets and failure-free probabilities computed with NumPy on 9 December 2026." },
  ],
};
