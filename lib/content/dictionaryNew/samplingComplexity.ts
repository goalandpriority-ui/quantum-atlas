import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const samplingComplexity: DictionaryTerm = {
  slug: "sampling-complexity",
  term: "Sampling Complexity",
  shortDefinition: "The study of how hard it is to produce random samples from a given probability distribution, rather than to answer a yes/no question. Quantum supremacy proposals (IQP circuits, boson sampling, random circuit sampling) rest on sampling-complexity arguments: if a classical computer could sample from these quantum distributions, the polynomial hierarchy would collapse.",
  category: "Complexity & Theory",
  definition: "Most of complexity theory is about decision problems with a single right answer. A quantum computer, however, naturally produces random outcomes drawn from a distribution set by its circuit. Sampling complexity asks how hard it is to produce such samples. This matters for near-term devices: a machine too noisy for Shor's algorithm might still sample from a distribution that classical computers cannot imitate. The theoretical evidence comes in steps. Bremner, Jozsa and Shepherd showed in 2010 that efficient classical sampling from commuting (IQP) circuits, even with each probability correct to within a factor below √2, would collapse the polynomial hierarchy, using Aaronson's PostBQP = PP theorem. Aaronson and Arkhipov proved the same for linear-optical boson sampling with exact sampling, and argued that approximate sampling is also hard under two conjectures about permanents of Gaussian matrices. Boixo and colleagues at Google proposed sampling from random circuits as a benchmark and target for about fifty superconducting qubits, and Bouland, Fefferman, Nirkhe and Vazirani showed that computing output probabilities of typical random circuits is #P-hard on average. The gap that remains is between these exact or multiplicative-error statements and the additive errors of real experiments.",
  technicalDefinition: "A circuit family is weakly simulable if a classical polynomial-time algorithm samples from distributions R_w close to the quantum output distributions P_w. Bremner et al. (arXiv:1005.1407) use multiplicative error, (1/c)P_w(x) ≤ R_w(x) ≤ c·P_w(x) for all x, and show c < √2 for IQP would give post-BPP = PP and PH = Δ₃. Aaronson and Arkhipov (arXiv:1011.3245) show exact classical boson sampling implies P^#P = BPP^NP, collapsing PH to the third level, and that approximate sampling in total variation distance would do so assuming the Permanent-of-Gaussians and Permanent Anti-Concentration conjectures. Bouland et al. (arXiv:1803.04402) prove average-case #P-hardness of computing random-circuit output probabilities, and note anti-concentration follows from known results.",
  analogy: "Asking a forger not to answer a question about a painting but to produce new paintings in the master's style that no expert can tell apart from the originals. Even if each brushstroke is easy to describe, producing a convincing sample of the whole style can be far harder than answering any single question about it.",
  useCases: [
    "Providing complexity-theoretic evidence for quantum supremacy experiments",
    "Choosing which sampling task (IQP, boson sampling, random circuits) to run on early hardware",
    "Identifying the conjectures that supremacy claims depend on, such as average-case hardness and anti-concentration",
    "Distinguishing exact, multiplicative-error and additive-error (total variation) simulation",
  ],
  relatedTerms: [
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "postbqp", term: "PostBQP" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
    { slug: "cross-entropy-benchmarking", term: "Cross-Entropy Benchmarking" },
    { slug: "boson", term: "Boson" },
    { slug: "oracle-separation", term: "Oracle Separation" },
    { slug: "quantum-advantage", term: "Quantum Advantage" },
  ],
  misconceptions: [
    "Hardness of computing output probabilities does not by itself make sampling hard. Sampling only needs to produce outcomes, not their probabilities; the PostBQP argument and the anti-concentration property are what link the two.",
    "A polynomial-hierarchy collapse is not a proof that P = NP. It is a consequence widely regarded as implausible, which is why it is used as evidence.",
    "Hardness for exact or multiplicative-error sampling does not carry over automatically to noisy experiments. Approximate (total variation) hardness for boson sampling rests on unproven conjectures.",
    "Sampling hardness does not make the task useful. Supremacy tasks are chosen to be hard, not to solve practical problems.",
  ],
  comparison: [
    "Sampling vs decision problems: a decision problem has one right answer; a sampling problem is solved by producing outcomes with the right distribution.",
    "Strong vs weak simulation: strong simulation computes output probabilities; weak simulation only produces samples. Bremner et al. use both notions.",
    "IQP vs boson sampling vs random circuits: IQP uses commuting gates, boson sampling uses photons in a linear-optical network (output probabilities are permanents), random circuits use random gates on qubits. All have PostBQP-style hardness for exact sampling.",
    "Multiplicative vs additive error: multiplicative error bounds every probability relative to itself; additive error bounds the total variation distance, which real devices can achieve more plausibly.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "IQP hardness", value: "Classical sampling within multiplicative error < √2 ⇒ PH = Δ₃ (Bremner, Jozsa, Shepherd, 2010)" },
    { label: "Boson sampling", value: "Exact classical sampling ⇒ P^#P = BPP^NP (Aaronson & Arkhipov, 2010)" },
    { label: "Approximate boson sampling", value: "Hard assuming the Permanent-of-Gaussians and Anti-Concentration conjectures" },
    { label: "Random circuits", value: "Average-case #P-hardness of output probabilities (Bouland et al., 2018)" },
    { label: "Target size", value: "About 50 superconducting qubits proposed by Boixo et al.; up to 42 simulated in their study" },
  ],
  article: [
    {
      h: "Why sampling?",
      p: [
        "Boixo and colleagues argued that sampling from the output distribution of pseudo-random quantum circuits is a natural benchmark task, and that sampling it classically requires direct numerical simulation with cost exponential in the number of qubits, as is typical of chaotic systems. Using supercomputer simulations of circuits with up to 42 qubits, they argued that quantum supremacy could be reached in the near term with about fifty superconducting qubits despite errors, and introduced cross entropy as a benchmark that approximates the circuit fidelity.",
        "Complexity theory supplies the evidence that no clever classical shortcut exists. Aaronson and Arkhipov frame the idea for linear optics: identical photons sent through a linear-optical network and counted at the outputs give a model not believed to be universal for quantum computation, yet able to solve sampling and search problems that are classically intractable under plausible assumptions.",
      ],
    },
    {
      h: "The postselection argument",
      p: [
        "The template comes from Aaronson's PostBQP = PP. Bremner, Jozsa and Shepherd showed that IQP circuits with postselection already reach PP. Suppose a classical algorithm could sample from every IQP circuit's distribution with each probability correct to within a factor c < √2. Then classical computation with postselection could decide every PP problem, so post-BPP = PP. Since post-BPP lies in the third level of the polynomial hierarchy, and by Toda's theorem PH ⊆ P^PP, the whole hierarchy would collapse to its third level. Aaronson and Arkhipov prove the analogous statement for boson sampling: exact classical sampling would give P^#P = BPP^NP.",
        "These arguments need exact or multiplicative-error sampling, because postselection amplifies tiny probabilities and any relative error in them. Experiments have small additive errors over the whole distribution, which allow some individual probabilities to be wildly wrong.",
      ],
      formula: ["(1/c)·P(x) ≤ R(x) ≤ c·P(x) ∀x,  c < √2  ⇒  post-BPP = PP  ⇒  PH = Δ₃"],
    },
    {
      h: "Approximate sampling: hardness on average and anti-concentration",
      p: [
        "To handle additive error, the argument changes. If a classical sampler is close to the ideal distribution in total variation, Stockmeyer's approximate counting, which Aaronson and Arkhipov use inside the class FBPP^NP, can estimate output probabilities of the classical sampler and hence approximate most ideal ones. So one needs two properties: that estimating typical output probabilities is #P-hard (average-case hardness), and that the output distribution is spread out enough that typical probabilities are not tiny compared with 1/2ⁿ (anti-concentration). Aaronson and Arkhipov state these as the Permanent-of-Gaussians Conjecture, that approximating the permanent of a matrix of independent Gaussian entries is #P-hard with high probability, and the Permanent Anti-Concentration Conjecture, that |Per(A)| ≥ √(n!)/poly(n) with high probability.",
        "Bouland, Fefferman, Nirkhe and Vazirani studied random circuit sampling and proved that computing output probabilities of typical random circuits is as hard as in the worst case, and therefore #P-hard, using the polynomial structure of amplitudes from the Feynman path integral. With anti-concentration following from known results, they describe random circuit sampling as the first supremacy proposal with both properties. They describe their worst-to-average-case reduction as necessary but not sufficient for the supremacy condition: supremacy needs most output probabilities to stay #P-hard even to approximate, robustly enough to cover constant total-variation error, and Bouland et al. note that such robust reductions are beyond current methods.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Brute-force strong simulation cost",
      setup: "Storing the full state vector of n qubits needs 2ⁿ complex amplitudes. Estimate memory for n = 42 and n = 53 at 8 bytes per amplitude (single-precision complex) and 16 bytes (double).",
      steps: [
        "n = 42: 2⁴² = 4.4 × 10¹² amplitudes → 35 TB (single) or 70 TB (double).",
        "n = 53: 2⁵³ = 9.0 × 10¹⁵ amplitudes → 72 PB (single) or 144 PB (double).",
        "Each extra qubit doubles the memory.",
      ],
      result: "Around 50 qubits the naive state-vector approach exceeds the largest memories, which is why Boixo et al. targeted about fifty qubits. Cleverer methods trade memory for time, so this is an upper-bound picture. QuantumAtlas arithmetic.",
    },
    {
      title: "Multiplicative vs additive error",
      setup: "An ideal 20-qubit distribution P has 2²⁰ outcomes. A sampler R makes the 1,000 smallest-probability outcomes (each with P = 10⁻⁹) zero, and adds the missing mass to one large outcome.",
      steps: [
        "Missing mass: 1,000 × 10⁻⁹ = 10⁻⁶.",
        "Total variation distance: half the sum of |P − R| = ½(10⁻⁶ + 10⁻⁶) = 10⁻⁶: tiny additive error.",
        "Multiplicative error on the zeroed outcomes: R/P = 0, outside any finite factor c.",
      ],
      result: "A sampler can be excellent in total variation yet fail the multiplicative condition completely, which is why exact and approximate hardness need different arguments. Illustrative example; QuantumAtlas calculation.",
    },
    {
      title: "Anti-concentration for a uniform-scale distribution",
      setup: "For n = 10 qubits, the uniform probability is 1/2ⁿ = 9.8 × 10⁻⁴. Suppose a distribution puts probability ≥ 1/2ⁿ on a constant fraction of outcomes. Why does that help?",
      steps: [
        "An approximate-counting algorithm with additive error ε/2ⁿ gives a useful relative estimate only if the true probability is not much smaller than 1/2ⁿ.",
        "If, say, 30% of outcomes have probability ≥ 1/2ⁿ, then estimates with additive error 0.1/2ⁿ are within 10% relative error on that 30%.",
        "If instead almost all mass sat on a few outcomes, typical probabilities would be ≪ 1/2ⁿ and additive estimates would say nothing.",
      ],
      result: "Anti-concentration turns additive closeness into relative closeness on a large fraction of outcomes, the step that links approximate sampling to #P-hardness. Illustrative numbers; QuantumAtlas derivation.",
    },
  ],
  practice: [
    { q: "What does weak simulation produce, and strong simulation compute?", a: "Weak simulation produces samples; strong simulation computes output probabilities." },
    { q: "What collapse follows from classical IQP sampling within multiplicative error c < √2?", a: "post-BPP = PP, and the polynomial hierarchy collapses to its third level." },
    { q: "Name Aaronson and Arkhipov's two conjectures.", a: "The Permanent-of-Gaussians Conjecture and the Permanent Anti-Concentration Conjecture." },
    { q: "What two properties did Bouland et al. establish for random circuit sampling?", a: "Average-case #P-hardness of computing output probabilities, and anti-concentration (from known results)." },
    { q: "Memory for a 45-qubit state vector at 16 bytes per amplitude?", a: "2⁴⁵ × 16 ≈ 5.6 × 10¹⁴ bytes, about 563 TB." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Porter–Thomas and anti-concentration (guide)", href: "/random-circuit-sampling-lab/porter-thomas-and-anti-concentration" },
  ],
  sources: [
    { label: "M. J. Bremner, R. Jozsa, D. J. Shepherd, “Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy”, arXiv:1005.1407", note: "arXiv abstract page and PDF opened 9 December 2026. Source of weak/strong simulation, multiplicative error, post-IQP = PP and the √2 collapse theorem.", href: "https://arxiv.org/abs/1005.1407" },
    { label: "S. Aaronson, A. Arkhipov, “The Computational Complexity of Linear Optics”, arXiv:1011.3245", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the boson sampling model, P^#P = BPP^NP for exact sampling, and the two permanent conjectures.", href: "https://arxiv.org/abs/1011.3245" },
    { label: "S. Boixo et al., “Characterizing Quantum Supremacy in Near-Term Devices”, arXiv:1608.00263", note: "arXiv abstract page and PDF opened 9 December 2026. Source of random circuit sampling as a benchmark, the 42-qubit simulations, the ~50-qubit target and cross entropy.", href: "https://arxiv.org/abs/1608.00263" },
    { label: "A. Bouland, B. Fefferman, C. Nirkhe, U. Vazirani, “Quantum Supremacy and the Complexity of Random Circuit Sampling”, arXiv:1803.04402", note: "arXiv abstract page and PDF opened 9 December 2026. Source of average-case #P-hardness and the anti-concentration remark.", href: "https://arxiv.org/abs/1803.04402" },
    { label: "QuantumAtlas calculation", note: "Memory estimates, the total-variation vs multiplicative example and the anti-concentration illustration computed on 9 December 2026; distributions are illustrative." },
  ],
};
