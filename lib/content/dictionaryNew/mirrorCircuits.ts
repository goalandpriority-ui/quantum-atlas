import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const mirrorCircuits: DictionaryTerm = {
  slug: "mirror-circuits",
  term: "Mirror Circuits",
  shortDefinition: "Test circuits built by running a circuit forward and then (almost) backward, so that without errors they output one known bit string. Because the right answer is known without classical simulation, they can benchmark processors of any width, and they can be made from random layers or from structured, algorithm-like layers.",
  category: "Benchmarks & Metrics",
  definition: "Many benchmarks need a classical computer to say what the right output is: cross-entropy benchmarking and quantum volume both compare measured outcomes with simulated probabilities, which becomes impossible for large circuits. A mirror circuit avoids that. Take any circuit C, append a 'quasi-inverse' that undoes C up to a known Pauli operation, and add some randomising layers in between. Without errors the whole thing produces one bit string that is easy to calculate, so success is simply the probability of seeing that string. Proctor and colleagues at Sandia National Laboratories introduced mirror-circuit benchmarks in 2020 and ran them on twelve IBM and Rigetti processors. They found that structured, periodic circuits failed at sizes up to ten times smaller than disordered random ones of the same shape, a warning that error rates from random circuits do not always predict how real programs behave. Their 2021 'mirror randomized benchmarking' turns randomised mirror circuits into a scalable randomized benchmarking protocol for many qubits.",
  technicalDefinition: "Proctor et al. (arXiv:2008.11294) mirror a circuit C by concatenating it with a quasi-inverse C̃⁻¹ that reverses C up to a Pauli, inserting extra layers before, between and after so that each mirror circuit M_C has a definite target bit string while keeping C's sensitivity to errors. Performance is the success probability S or the polarization P = (S − 1/2^w)/(1 − 1/2^w) for width w. In mirror randomized benchmarking (Proctor et al., arXiv:2112.09853) circuits contain d/2 pairs of a random Clifford layer and its inverse, d + 1 layers of random Paulis and an outer random one-qubit Clifford layer with its inverse; each circuit's effective polarization S = [4ⁿ/(4ⁿ − 1)] Σ_k (−½)^k h_k − 1/(4ⁿ − 1), with h_k the probability of an output at Hamming distance k from the target, is averaged and fitted to A·p^d, and r = (4ⁿ − 1)(1 − p)/4ⁿ estimates the average infidelity of a Pauli-dressed n-qubit layer.",
  analogy: "Checking a translator by having them translate a paragraph into another language and then back again. You need not speak the other language: if the paragraph comes back word for word, the translation was probably good. If certain kinds of sentence, say long repetitive ones, come back garbled more often than random sentences, you have learned something a random test would miss.",
  useCases: [
    "Benchmarking processors too wide for classical simulation of the ideal output",
    "Measuring a processor's capability on structured or algorithm-like circuits, not only random ones",
    "Scalable randomized benchmarking of many-qubit layers (mirror RB)",
    "Revealing crosstalk by comparing many-qubit layer errors with one- and two-qubit calibration data",
  ],
  relatedTerms: [
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "quantum-volume", term: "Quantum Volume" },
    { slug: "cross-entropy-benchmarking", term: "Cross-Entropy Benchmarking" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "coherent-error", term: "Coherent Error" },
    { slug: "cycle-benchmarking", term: "Cycle Benchmarking" },
  ],
  misconceptions: [
    "A mirror circuit is not just C followed by C⁻¹. A plain inverse can cancel coherent errors exactly; the quasi-inverse and randomising layers are there to keep the circuit's sensitivity to errors.",
    "Random-circuit error rates do not automatically predict algorithm performance. Proctor et al. found structured programs failing up to an order of magnitude earlier, by program size, than disordered ones.",
    "Success probability alone is misleading at small width. For one qubit a random guess succeeds half the time; the polarization rescaling removes that floor.",
    "Mirror circuits do not test whether a device produces a particular hard-to-simulate distribution. They test whether it can run particular programs correctly, which Proctor et al. call measuring capability.",
  ],
  comparison: [
    "Mirror circuits vs quantum volume and XEB: QV and XEB need classical simulation of ideal output probabilities; mirror circuits have a known target bit string.",
    "Mirror RB vs standard Clifford RB: standard RB needs random n-qubit Cliffords and an inverting Clifford, which become impractical beyond a few qubits; mirror RB uses layers and their inverses, simulated up to 225 qubits.",
    "Mirror RB vs direct RB: Proctor et al. note both need random layers that quickly spread errors (local twirling); mirror RB does not need a final global inversion step.",
    "Randomized vs structured mirror circuits: randomized ones give an average layer error; structured ones probe how errors add up in ordered programs, where coherent errors can accumulate.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced", value: "Proctor, Rudinger, Young, Nielsen, Blume-Kohout (Sandia), arXiv:2008.11294" },
    { label: "Experiment", value: "Randomized mirror circuits on twelve IBM and Rigetti processors" },
    { label: "Key finding", value: "Structured programs failed up to 10× earlier (by size) than disordered ones" },
    { label: "Mirror RB", value: "arXiv:2112.09853: simulated up to 225 qubits, run on up to 16 IBM qubits" },
    { label: "Metric", value: "Polarization P = (S − 1/2^w)/(1 − 1/2^w); MRB r = (4ⁿ − 1)(1 − p)/4ⁿ" },
  ],
  article: [
    {
      h: "How mirroring works",
      p: [
        "Proctor et al. start from any circuit C of width w (qubits) and depth d (layers). Mirroring appends a quasi-inverse C̃⁻¹, which undoes C up to a Pauli operation, and inserts special layers before, after and between C and C̃⁻¹. They describe quasi-inversion as inspired by the Loschmidt echo and early randomized benchmarking. The result is a family of mirror circuits, each with one definite, efficiently computable target output, while the extra layers preserve the original circuit's sensitivity to errors so that performance on the mirror circuits represents performance on C.",
        "Because the target is known, performance is just the probability S of observing it. To compare widths fairly they rescale it to the polarization P = (S − 1/2^w)/(1 − 1/2^w), which is zero for a completely random output. Their example: S = 1/2 is reasonably good for a 10-qubit circuit (P ≈ 1/2) but means total failure for one qubit.",
      ],
      formula: ["M_C = (pre-layer) · C̃⁻¹ · (middle layer) · C · (post-layer)", "P = (S − 1/2^w) / (1 − 1/2^w)"],
    },
    {
      h: "Capability, not just error rates",
      p: [
        "Proctor et al. frame mirror circuits as measuring capability: which programs a processor can run successfully. They built benchmarks from disordered random circuits and from highly structured, periodic circuits, using gates that respect each processor's connectivity, and ran randomized mirror circuits of many widths and depths on twelve publicly accessible IBM and Rigetti processors, plotting results in a volumetric (width × depth) chart with 40 circuits per shape and embedding.",
        "Their headline result is that current hardware suffers complex errors that cause structured programs to fail up to an order of magnitude earlier, measured by program size, than disordered ones. Error metrics inferred from random circuits therefore do not accurately predict performance on useful, structured programs. One natural explanation is that ordered sequences let coherent errors add up, whereas random layers scramble them, but the paper's own claim is the empirical gap.",
      ],
    },
    {
      h: "Mirror randomized benchmarking",
      p: [
        "In a follow-up, Proctor et al. note that existing randomized benchmarking methods become infeasible beyond roughly five qubits, and turn randomized mirror circuits into a scalable protocol. Each circuit has d/2 pairs of a random Clifford layer and its inverse, d + 1 layers of random Paulis, and an outer layer of random one-qubit Cliffords with its inverse; d counts Pauli-dressed layers. In their demonstrations a layer is a set of parallel CNOTs between connected qubits plus random single-qubit Cliffords on the rest, which makes two-qubit gate errors, including crosstalk, visible.",
        "For each circuit they compute an effective polarization from the whole distribution of Hamming distances to the target, average over circuits at each depth, fit A·p^d, and convert p into r, an estimate of the infidelity of an average n-qubit layer. They validated it in simulations of up to 225 qubits with error rates of 0.1–1%, and on 1, 2, 4, 8 and 16-qubit subsets of an IBM processor, where it revealed crosstalk not seen in one- and two-qubit calibration data.",
      ],
      formula: [
        "S = [4ⁿ/(4ⁿ − 1)] Σ_(k=0..n) (−½)^k h_k − 1/(4ⁿ − 1)",
        "S̄_d = A·p^d,   r = (4ⁿ − 1)(1 − p)/4ⁿ",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Polarization rescaling",
      setup: "Convert success probabilities S into polarizations P for (w, S) = (2, 0.5), (4, 0.5), (10, 0.5) and (10, 0.9).",
      steps: [
        "w = 2: (0.5 − 0.25)/(0.75) = 0.333.",
        "w = 4: (0.5 − 0.0625)/(0.9375) = 0.467.",
        "w = 10: (0.5 − 0.00098)/(0.99902) = 0.4995.",
        "w = 10, S = 0.9: P = 0.8999.",
      ],
      result: "For wide circuits P ≈ S; for narrow ones the random-guess floor matters and P is noticeably lower. QuantumAtlas arithmetic.",
    },
    {
      title: "Effective polarization from Hamming distances",
      setup: "Compute S = [4ⁿ/(4ⁿ − 1)] Σ (−½)^k h_k − 1/(4ⁿ − 1) for: a perfect 1-qubit output (h = 1, 0); a uniformly random 1-qubit output (0.5, 0.5); 4 qubits where each output bit is independently flipped with probability q = 0.02 or 0.05.",
      steps: [
        "Perfect: S = (4/3)(1) − 1/3 = 1.",
        "Uniform random, 1 qubit: (4/3)(0.5 − 0.25) − 1/3 = 0.",
        "4 qubits, q = 0.02: h₀ = 0.922 (success probability) and S = 0.885.",
        "4 qubits, q = 0.05: h₀ = 0.815 and S = 0.731.",
      ],
      result: "S equals 1 for a perfect output and 0 for pure noise, and uses near-miss outcomes (k = 1, 2, …) with alternating weights instead of only counting exact successes. Illustrative error model; QuantumAtlas calculation.",
    },
    {
      title: "From a decay to a layer error",
      setup: "Suppose mirror RB fits give p = 0.97 on 4 qubits and p = 0.85 on 16 qubits (illustrative). Compute r and the benchmark depth at which S̄ halves (ignoring A).",
      steps: [
        "n = 4: r = (256 − 1)(0.03)/256 = 0.0299.",
        "n = 16: r = (4¹⁶ − 1)(0.15)/4¹⁶ = 0.150.",
        "Half-life depth: ln 0.5 / ln p = 22.8 layers (p = 0.97) and 4.3 layers (p = 0.85).",
      ],
      result: "For many qubits the factor (4ⁿ − 1)/4ⁿ is essentially 1, so r ≈ 1 − p. A 15% error per 16-qubit layer means a structured algorithm on those qubits survives only a few layers. Illustrative values; QuantumAtlas calculation.",
    },
  ],
  practice: [
    { q: "Why do mirror circuits not need classical simulation to score?", a: "Without errors each mirror circuit outputs one known, efficiently computable bit string, so success is just the probability of seeing it." },
    { q: "What is the polarization of S = 0.3 on 3 qubits?", a: "(0.3 − 0.125)/(0.875) = 0.2." },
    { q: "What did Proctor et al. find when comparing structured and disordered programs?", a: "Structured programs failed up to an order of magnitude earlier, by program size, than disordered ones." },
    { q: "In mirror RB, what does r estimate?", a: "The average infidelity of a Pauli-dressed n-qubit layer drawn from the chosen layer distribution." },
    { q: "Why might standard Clifford RB be impractical on 16 qubits while mirror RB works?", a: "Standard RB needs random 16-qubit Cliffords and an inverse, compiling into very deep circuits; mirror RB uses native layers and their inverses." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Coherent and incoherent noise in RB (guide)", href: "/randomized-benchmarking-lab/coherent-and-incoherent-noise-in-rb" },
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
  ],
  sources: [
    { label: "T. Proctor, K. Rudinger, K. Young, E. Nielsen, R. Blume-Kohout, “Measuring the Capabilities of Quantum Computers”, arXiv:2008.11294", note: "arXiv abstract page and PDF opened 9 December 2026. Source of mirroring and quasi-inversion, the polarization definition and example, the twelve IBM and Rigetti processors, 40 circuits per shape, and the structured vs disordered result.", href: "https://arxiv.org/abs/2008.11294" },
    { label: "T. Proctor, S. Seritan, K. Rudinger, E. Nielsen, R. Blume-Kohout, K. Young, “Scalable randomized benchmarking of quantum computers using mirror circuits”, arXiv:2112.09853", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the mirror RB circuit structure, effective polarization formula, r formula, 225-qubit simulations, the 1–16 qubit IBM demonstrations and the crosstalk result.", href: "https://arxiv.org/abs/2112.09853" },
    { label: "QuantumAtlas calculation", note: "Polarizations, effective polarizations under independent bit flips, layer errors and half-life depths computed with NumPy on 9 December 2026. Error rates and decays are illustrative." },
  ],
};
