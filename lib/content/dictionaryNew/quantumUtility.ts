import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumUtility: DictionaryTerm = {
  slug: "quantum-utility",
  term: "Quantum Utility",
  shortDefinition: "Informal term for a quantum computer producing reliable results for a problem at a scale where brute-force classical simulation is no longer practical, without yet claiming it beats the best classical method. It is a weaker claim than quantum advantage, and the 2023 127-qubit experiment that introduced the phrase was soon matched by fast classical simulations.",
  category: "Benchmarks & Metrics",
  definition: "The phrase appears in the title of a 2023 IBM experiment, 'Evidence for the utility of quantum computing before fault tolerance' (Nature 618, 500, as cited by the papers below), which ran a kicked Ising model on 127 qubits of an Eagle processor and used zero-noise extrapolation to correct the results. The idea behind the word is that a noisy, uncorrected quantum computer might already be a useful scientific tool, giving trustworthy answers for circuits too large for exact classical simulation, even if nobody has proved that no classical method can do as well. That second step, beating every classical method, is what quantum advantage would require. In June 2023, two groups posted classical simulations of the same circuits. Tindall and colleagues at the Flatiron Institute used tensor networks shaped like the processor's lattice and got single-site magnetizations accurate to about 10⁻¹⁴ in under 10 seconds on a laptop. Begušić and Chan at Caltech used sparse Pauli dynamics on a single laptop core, one to two minutes per data point. Quantum utility is therefore best read as a moving target defined against the classical methods of the day.",
  technicalDefinition: "There is no formal definition. In practice a utility claim has three parts: (1) a quantum computation at a size beyond exact brute-force simulation (for example 127 qubits); (2) evidence that the error-mitigated outputs are accurate, typically checked against exactly simulable special cases such as Clifford points or small light cones; (3) comparison with approximate classical methods. The 2023 experiment simulated U = [R_ZZ R_X(θ_h)]^t with R_ZZ a layer of Clifford ZZ rotations on every edge of the heavy-hex lattice and R_X(θ_h) on every qubit, for up to 20 Trotter steps; Begušić and Chan reproduced it at θ_h = kπ/32 (k = 0…16), and Tindall et al. with a belief-propagation-contracted tensor network.",
  analogy: "An early telescope that resolves craters on the Moon better than anyone can draw from naked-eye observation. It is useful, but a better drawing technique or a different instrument might show the same craters, so being useful is not the same as being the best tool available.",
  useCases: [
    "Describing experiments in which noisy quantum processors with error mitigation reach sizes beyond exact classical simulation",
    "Setting targets for classical simulation methods, which are then tested against the quantum results",
    "Framing near-term scientific applications such as dynamics of spin models",
    "Comparing claims more modest than quantum advantage or supremacy",
  ],
  relatedTerms: [
    { slug: "quantum-advantage", term: "Quantum Advantage" },
    { slug: "quantum-supremacy", term: "Quantum Supremacy" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
    { slug: "nisq", term: "NISQ" },
    { slug: "heavy-hex-lattice", term: "Heavy-Hex Lattice" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "layer-fidelity", term: "Layer Fidelity" },
  ],
  misconceptions: [
    "Quantum utility does not mean quantum advantage. A utility claim says the quantum result is useful and accurate at scale, not that classical methods cannot match it.",
    "127 qubits does not by itself imply classical intractability. Tindall et al. note that local expectation values of many shallow circuits can be computed classically in polynomial time.",
    "A fast classical simulation does not make the experiment worthless. It shows that this particular circuit family was classically tractable, and the experiment served as a benchmark that motivated better classical methods.",
    "Error mitigation is not error correction. Zero-noise extrapolation estimates noiseless expectation values from noisy runs at amplified noise; it adds sampling cost and does not protect long computations.",
  ],
  comparison: [
    "Utility vs advantage: utility is about accurate results beyond brute-force simulation; advantage requires beating the best known classical method on time, cost or accuracy.",
    "Utility vs supremacy: supremacy experiments (random-circuit sampling) target a task chosen to be classically hard, not one chosen to be useful.",
    "Mitigated NISQ utility vs fault-tolerant computation: utility experiments use error mitigation on uncorrected qubits; fault tolerance uses logical qubits and can in principle run arbitrarily long computations.",
    "Quantum utility vs layer fidelity and EPLG: these benchmarks measure hardware quality; utility is a claim about a specific computation's usefulness.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Phrase from", value: "Title of IBM's 2023 kicked-Ising experiment, Nature 618, 500 (as cited by Tindall et al. and Begušić & Chan)" },
    { label: "Experiment", value: "Kicked Ising dynamics on 127 qubits of an Eagle processor, zero-noise extrapolated" },
    { label: "Tensor network response", value: "Magnetization to ~10⁻¹⁴ in under 10 s on a laptop (Tindall et al.)" },
    { label: "Pauli dynamics response", value: "1–2 minutes per point on one laptop core (Begušić & Chan)" },
    { label: "Reported quantum wall-clock", value: "4 h and 9.5 h for two of the panels; ~5 min estimated without classical processing" },
  ],
  article: [
    {
      h: "The experiment behind the word",
      p: [
        "The circuit alternates a layer of two-qubit R_ZZ gates on every edge of the heavy-hex lattice with a layer of single-qubit X rotations by angle θ_h, repeated for t Trotter steps; it is a discretised kicked Ising model. Because the R_ZZ layer used is a Clifford operation, the only non-Clifford gates are the X rotations, and at θ_h = 0 or π/2 the whole circuit is Clifford and exactly simulable. The experiment measured magnetizations and higher-weight observables across θ_h, using zero-noise extrapolation, and compared them with matrix product state and isometric tensor network simulations, which Begušić and Chan report did not produce sufficiently accurate results for the considered circuits.",
      ],
      formula: ["U = [R_ZZ · R_X(θ_h)]^t", "R_ZZ = product of Clifford ZZ rotations over edges ⟨i,j⟩,   R_X(θ_h) = Π_i exp(−i θ_h X_i/2)"],
    },
    {
      h: "The classical responses",
      p: [
        "Tindall, Fishman, Stoudenmire and Sels built a tensor network with the same geometry as the heavy-hex lattice and contracted it approximately with belief propagation, which works well when correlations are tree-like, as on this lattice. They report that their simulation was significantly more accurate and precise than the quantum processor; single-site magnetization after five steps reached an accuracy of about 10⁻¹⁴ in under 10 seconds on a laptop, and higher-weight observables took under 4 minutes using at most 0.3 GB of memory. They also simulated the infinite lattice to long times.",
        "Begušić and Chan used sparse Pauli dynamics: evolve the observable backwards through the circuit in the Pauli basis and drop small terms, controlled by a truncation order. Each point took one to two minutes on a single laptop core, which they describe as two orders of magnitude faster than the reported quantum wall-clock times of 4 h and 9.5 h for two panels, and faster than the roughly 5 minutes estimated for the hardware without classical processing. Their results agreed well with the zero-noise-extrapolated data.",
      ],
      table: {
        head: ["Method", "Hardware", "Time reported", "Source"],
        rows: [
          ["Quantum + ZNE", "127-qubit Eagle", "4 h and 9.5 h wall clock (two panels)", "As reported by Begušić & Chan"],
          ["Quantum, no classical processing", "127-qubit Eagle", "≈5 min (estimate)", "As reported by Begušić & Chan"],
          ["Belief-propagation tensor network", "Laptop", "< 10 s (magnetization), < 4 min (high weight)", "Tindall et al."],
          ["Sparse Pauli dynamics", "One laptop core", "1–2 min per point", "Begušić & Chan"],
        ],
      },
    },
    {
      h: "What the episode shows",
      p: [
        "Tindall et al. stress that practicality is what matters, since local expectation values of many shallow circuits and the output distribution of noisy random circuits can formally be computed in polynomial time classically. A utility claim therefore rests on the circuits chosen: dynamics that stay near Clifford, or whose correlations are tree-like, give classical methods structure to exploit. Stronger claims need circuits that remove that structure, deeper circuits or larger error-corrected machines, and a careful comparison with the best classical method at the time of the claim.",
        "Benchmarks interact with this question too. McKay et al. point out that quantum volume does not capture all valuable computations, giving error-mitigated Hamiltonian simulation at scale as an example of something that might be valuable on hardware that cannot pass larger QV tests; layer fidelity was proposed partly to measure performance at that scale.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How much faster was the classical simulation?",
      setup: "Begušić and Chan report 1–2 minutes per point vs 4 h and 9.5 h of quantum wall-clock time, and about 5 minutes estimated hardware time.",
      steps: [
        "4 h = 240 min; 240/2 = 120× (using the slower 2-minute figure).",
        "9.5 h = 570 min; 570/2 = 285×.",
        "Against the 5-minute hardware estimate: 5/2 = 2.5× to 5/1 = 5×.",
      ],
      result: "Two orders of magnitude against wall-clock time, but only a factor of a few against raw hardware time, which is why both comparisons are quoted. QuantumAtlas arithmetic on published figures.",
    },
    {
      title: "Counting non-Clifford gates",
      setup: "In U = [R_ZZ R_X(θ_h)]^t on 127 qubits, the R_ZZ layers are Clifford and each R_X layer has one rotation per qubit. Count non-Clifford rotations for t = 5 and t = 20 at a generic θ_h.",
      steps: [
        "t = 5: 5 × 127 = 635 rotations.",
        "t = 20: 20 × 127 = 2,540 rotations.",
        "At θ_h = π/2 every rotation is Clifford, so the count of non-Clifford gates is zero.",
      ],
      result: "Hundreds of non-Clifford gates rule out exact methods whose cost grows exponentially in that count, which is why Begušić and Chan used a truncated method. QuantumAtlas count from the circuit definition.",
    },
    {
      title: "Why extrapolation adds uncertainty",
      setup: "Illustrative zero-noise extrapolation: an observable measured at noise scale factors 1, 1.5 and 2 gives 0.60, 0.50 and 0.42. Extrapolate to zero noise with a linear and a quadratic fit.",
      steps: [
        "Linear fit: slope −0.18, intercept 0.777.",
        "Quadratic fit through the three points: intercept 0.860.",
        "The two extrapolated values differ by 0.08, more than the gap between the raw measurements.",
      ],
      result: "The mitigated answer depends on the fit model, so utility claims need independent checks such as exactly simulable points. Illustrative numbers; QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "What is the difference between quantum utility and quantum advantage?", a: "Utility claims accurate, useful results beyond brute-force simulation; advantage claims to beat the best classical methods." },
    { q: "Why are the circuits easy to check at θ_h = π/2?", a: "All gates are then Clifford, so the circuit can be simulated exactly and efficiently." },
    { q: "Which property of the heavy-hex lattice did Tindall et al. exploit?", a: "Its tree-like structure, which makes belief-propagation contraction of a matching tensor network accurate." },
    { q: "How fast was sparse Pauli dynamics per point?", a: "One to two minutes on a single laptop core." },
    { q: "Does a classical simulation of a utility experiment prove noisy quantum computers are useless?", a: "No. It shows that this circuit family is classically tractable; other circuits may not be." },
  ],
  tryIt: [
    { label: "Random Circuit Sampling Lab", href: "/random-circuit-sampling-lab" },
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
  ],
  sources: [
    { label: "J. Tindall, M. Fishman, E. M. Stoudenmire, D. Sels, “Efficient tensor network simulation of IBM's Eagle kicked Ising experiment”, arXiv:2306.14887", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the belief-propagation tensor network method, the 10⁻¹⁴ accuracy in under 10 s, under 4 minutes and 0.3 GB for higher-weight observables, infinite-lattice simulations, and the polynomial-time remarks. Also the citation of the IBM experiment as Nature 618, 500–505 (2023).", href: "https://arxiv.org/abs/2306.14887" },
    { label: "T. Begušić, G. K.-L. Chan, “Fast classical simulation of evidence for the utility of quantum computing before fault tolerance”, arXiv:2306.16372", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the circuit definition, sparse Pauli dynamics, 1–2 minutes per point, the 4 h, 9.5 h and ≈5 min figures, θ_h = kπ/32 and agreement with ZNE data.", href: "https://arxiv.org/abs/2306.16372" },
    { label: "D. C. McKay et al., “Benchmarking Quantum Processor Performance at Scale”, arXiv:2311.05933", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the remark on error-mitigated Hamiltonian simulation at scale.", href: "https://arxiv.org/abs/2311.05933" },
    { label: "QuantumAtlas calculation", note: "Speed ratios, gate counts and the illustrative extrapolation computed with NumPy on 9 December 2026. The IBM Nature paper itself was not reachable from our network; its details here are as cited by the two arXiv papers above." },
  ],
};
