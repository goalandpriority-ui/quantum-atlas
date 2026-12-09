import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cycleBenchmarking: DictionaryTerm = {
  slug: "cycle-benchmarking",
  term: "Cycle Benchmarking",
  shortDefinition: "A benchmarking protocol that measures the process fidelity of one whole 'clock cycle' of operations applied across an entire register at once, including crosstalk and other correlated errors. It repeats the cycle with random Pauli gates in between, so state-preparation and measurement errors drop out and the cost does not grow with the number of qubits.",
  category: "Benchmarks & Metrics",
  definition: "Standard randomized benchmarking measures the average error of a gate set on one or two qubits. On a real processor, though, gates run in parallel across the whole chip, and errors that only appear when everything runs together (crosstalk, correlated noise) are missed if qubits are benchmarked one pair at a time. Cycle benchmarking, introduced by Erhard, Wallman and co-authors in 2019, treats a cycle (the set of operations applied to the entire register in one time step, like a clock cycle in a classical processor) as the object to characterise. The cycle is applied many times, with layers of random single-qubit Pauli gates in between. The random Paulis turn whatever noise the cycle has into an effective Pauli channel, so errors add up predictably from one repetition to the next. By comparing how fast a set of Pauli expectation values decays between two sequence lengths, the protocol extracts the process fidelity of the cycle, independent of preparation and measurement errors. The authors prove that the number of Pauli observables that must be sampled does not grow with the number of qubits, and demonstrated it on a trapped-ion processor with up to 10 qubits.",
  technicalDefinition: "For a cycle G of interest, Erhard et al. (arXiv:1902.08543) choose a set 𝒫 of K random N-qubit Pauli matrices and two lengths m₁ < m₂. For each P ∈ 𝒫, length m and repetition l = 1…L they build C(P) = R_m G R_(m−1) G … R₁ G R₀ with independent random Pauli cycles R_i, prepare a +1 eigenstate of P, run C(P), and estimate f_(P,m,l) = Tr[C(P)·C̃(ρ)], the overlap of the noisy output with the ideal Pauli. The composite (dressed) process fidelity is F = (1/|𝒫|) Σ_P (Σ_l f_(P,m₂,l) / Σ_l f_(P,m₁,l))^(1/(m₂−m₁)). Because SPAM affects f equally at both lengths, it cancels in the ratio. With randomized compiling, the random Paulis can be absorbed into neighbouring single-qubit gates, so the protocol adds little overhead.",
  analogy: "Testing a whole marching band rather than each musician in a practice room. A trumpet player may be perfect alone but drift when the drums next to them start. Cycle benchmarking has everyone play the same bar over and over, with small random variations in between so that errors cannot cancel by luck, and measures how quickly the whole band drifts out of tune.",
  useCases: [
    "Measuring the fidelity of a full layer of parallel gates, including crosstalk between neighbours",
    "Checking whether per-qubit error rates stay constant as a register grows",
    "Characterising entangling cycles such as global Mølmer–Sørensen gates in trapped ions",
    "Supplying the error rates of 'dressed cycles' for use with randomized compiling",
  ],
  relatedTerms: [
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "process-fidelity", term: "Process Fidelity" },
    { slug: "layer-fidelity", term: "Layer Fidelity" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "spam-errors", term: "SPAM Errors" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "coherent-error", term: "Coherent Error" },
  ],
  misconceptions: [
    "Cycle benchmarking is not randomized benchmarking with bigger Cliffords. It never inverts random N-qubit Cliffords, which become very costly to compile on many qubits; it uses random single-qubit Paulis and measures Pauli expectation values.",
    "It does not need exponentially many measurements. Erhard et al. prove the number of Pauli matrices to sample is independent of qubit number; in their four-qubit test, about 20 of the 255 possible Paulis were enough.",
    "The register fidelity falling with size is not evidence that gates got worse. Fidelity of a whole register is roughly a product over qubits; Erhard et al. use the data to show the error per qubit did not increase with size.",
    "Cycle benchmarking does not report a full error model. It reports a process fidelity; finer detail needs extra steps such as estimating individual Pauli error rates.",
  ],
  comparison: [
    "Cycle benchmarking vs standard RB: RB averages over Clifford sequences on a few qubits; CB measures one fixed cycle on the whole register, and Erhard et al. note RB had only been applied to operations on three or fewer qubits.",
    "Cycle benchmarking vs direct fidelity estimation: both estimate process fidelity, but direct fidelity estimation includes SPAM errors in the result, which Erhard et al. say grows with system size.",
    "Cycle benchmarking vs layer fidelity: both target many qubits at once; layer fidelity combines simultaneous direct RB on disjoint gate layers, CB repeats a full cycle dressed with Paulis.",
    "Cycle benchmarking vs process tomography: tomography reconstructs everything but has only been done fully on up to three qubits (as cited by Erhard et al.); CB extracts one number efficiently.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced by", value: "Erhard, Wallman et al., arXiv:1902.08543 (2019)" },
    { label: "Demonstration", value: "Trapped-ion processor, registers of 2, 4, 6, 8 and 10 qubits" },
    { label: "Entangling gate result", value: "MS gate process fidelity 99.6(1)% (2 qubits) to 86(2)% (10 qubits)" },
    { label: "Scaling", value: "Number of sampled Paulis independent of qubit number; K ≈ 20 sufficed for 4 qubits" },
    { label: "SPAM", value: "Cancels in the ratio of decays at two sequence lengths" },
  ],
  article: [
    {
      h: "Why a cycle, not a gate",
      p: [
        "Erhard et al. point out that full characterisation (process or gate set tomography) needs resources that grow exponentially with qubit number, so the largest fully characterised processes acted on three qubits. Randomized benchmarking is efficient in principle, but on N qubits each random Clifford is a large circuit; at 0.1% error per two-qubit operation, a single 10-qubit Clifford would already carry an error of order 10%, which makes the decay hard to measure. Benchmarking small subsets instead misses crosstalk and other spatially correlated errors, which they note typically raise the overhead of fault-tolerant error correction.",
        "Their answer is to characterise a cycle: the set of operations applied across the whole register in one time slot, analogous to a classical clock cycle. That is the object an algorithm actually executes, so its fidelity is the number that matters for predicting algorithm performance.",
      ],
    },
    {
      h: "The protocol",
      p: [
        "For each sampled Pauli P and each of two lengths, random circuits are built by alternating the cycle with independent random Pauli layers. The circuit starts in a +1 eigenstate of P and ends with a measurement of the Pauli that P becomes under the ideal circuit. The random Paulis tailor the cycle's noise into a Pauli channel, so each Pauli expectation value decays exponentially with the number of repetitions. Taking the ratio of the averaged expectation values at m₂ and m₁ and the (m₂ − m₁)-th root gives one decay factor per Pauli; averaging these over the sampled Paulis gives the process fidelity of the dressed cycle.",
        "Because preparation and measurement errors multiply the expectation value by the same factor at both lengths, they cancel in the ratio. Erhard et al. also checked that the estimate does not depend on which pair of lengths is used, as expected for Markovian noise: for six qubits, different pairs of lengths gave fidelities that agreed within 0.1%, smaller than the 0.4% uncertainties.",
      ],
      formula: [
        "C(P) = R_m G R_(m−1) G ⋯ R₁ G R₀",
        "F = (1/|𝒫|) Σ_(P∈𝒫) [ Σ_l f_(P,m₂,l) / Σ_l f_(P,m₁,l) ]^(1/(m₂ − m₁))",
      ],
    },
    {
      h: "Results on up to ten ions",
      p: [
        "The experiment ran cycle benchmarking on local (single-qubit) gate cycles and on cycles containing a global Mølmer–Sørensen entangling gate, on registers of 2 to 10 trapped ions. Dividing the dressed MS-cycle fidelity by the local-cycle fidelity reproduces their MS-gate column (see the worked example). The MS gate fidelity fell from 99.6(1)% on two qubits to 86(2)% on ten. The authors stress the more important finding: the data show that the error per single-qubit gate and per two-qubit coupling did not increase with system size.",
      ],
      table: {
        head: ["Qubits", "Local gates", "Dressed MS cycle", "MS gate"],
        rows: [
          ["2", "99.37(7)%", "98.92(8)%", "99.6(1)%"],
          ["4", "97.25(8)%", "94.3(1)%", "97.0(2)%"],
          ["6", "96.9(2)%", "91.2(3)%", "94.1(4)%"],
          ["8", "92.8(8)%", "85(1)%", "91(2)%"],
          ["10", "90.9(6)%", "78(1)%", "86(2)%"],
        ],
        caption: "Process fidelities from cycle benchmarking, Table I of Erhard et al., arXiv:1902.08543.",
      },
    },
    {
      h: "How many Paulis are enough?",
      p: [
        "A full N-qubit characterisation would need all 4^N − 1 non-identity Paulis. Erhard et al. prove the number to sample is independent of N, and tested this on four qubits by measuring all 255 decays and then re-estimating the fidelity from random subsets of size K. The observed standard error was 0.0135/√K, between the projection-noise lower bound (0.00151/√K) and their theoretical upper bound (0.0252/√K). With K ≈ 20 Paulis the fidelity was determined to better than (1 − F)/√K.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Why SPAM cancels",
      setup: "Suppose the true dressed-cycle fidelity is F = 0.9725 (the 4-qubit local value in Table I) and preparation plus measurement errors multiply every expectation value by A = 0.85 (illustrative). Use m₁ = 4, m₂ = 40 and a single Pauli whose decay equals F.",
      steps: [
        "f(4) = 0.85 × 0.9725⁴ = 0.760.",
        "f(40) = 0.85 × 0.9725⁴⁰ = 0.279.",
        "Ratio^(1/36) = (0.279/0.760)^(1/36) = 0.9725.",
        "Naively reading the fidelity from f(4) alone: 0.760^(1/4) = 0.934, badly wrong.",
      ],
      result: "The factor A drops out of the ratio exactly, which is why CB can be accurate even when SPAM is much worse than the gates. QuantumAtlas calculation with an illustrative A and an idealised single-decay model.",
    },
    {
      title: "Error per qubit from register fidelity",
      setup: "Use the local-gate fidelities from Table I. If errors were independent across qubits, F_register ≈ (F_qubit)^N. Compute 1 − F^(1/N).",
      steps: [
        "N = 2: 1 − 0.9937^(1/2) = 0.32%.",
        "N = 4: 1 − 0.9725^(1/4) = 0.69%.",
        "N = 6: 1 − 0.969^(1/6) = 0.52%.",
        "N = 8: 1 − 0.928^(1/8) = 0.93%.",
        "N = 10: 1 − 0.909^(1/10) = 0.95%.",
      ],
      result: "The per-qubit cycle error stays below about 1% across all sizes. This crude estimate treats every qubit as identical and independent; Erhard et al. reach their conclusion about size-independent error rates from their own analysis. QuantumAtlas calculation.",
    },
    {
      title: "Recovering the MS gate fidelity",
      setup: "Test whether the MS-gate column of Table I equals the dressed MS cycle with the local Pauli layers divided out. Divide the dressed value by the local value for each register size.",
      steps: [
        "2: 0.9892/0.9937 = 0.995.  4: 0.943/0.9725 = 0.970.",
        "6: 0.912/0.969 = 0.941.  8: 0.85/0.928 = 0.916.",
        "10: 0.78/0.909 = 0.858.",
      ],
      result: "These ratios reproduce the MS column of Table I (99.6, 97.0, 94.1, 91, 86%) within rounding. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What is a 'cycle' in cycle benchmarking?", a: "The set of operations applied to the entire register in one time step, analogous to a classical clock cycle." },
    { q: "Why are random Pauli layers inserted between repetitions?", a: "They tailor the cycle's noise into an effective Pauli channel, so expectation values decay exponentially and the decay gives the process fidelity." },
    { q: "How does CB remove SPAM errors?", a: "It takes the ratio of expectation values at two sequence lengths; SPAM multiplies both by the same factor and cancels." },
    { q: "Roughly how many Pauli matrices did Erhard et al. need for four qubits?", a: "About 20, out of 255 possible." },
    { q: "With a dressed MS cycle of 0.85 and local cycle of 0.928 on 8 ions, what is the MS gate fidelity?", a: "0.85/0.928 ≈ 0.916, i.e. about 91%." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Fitting the decay and SPAM (guide)", href: "/randomized-benchmarking-lab/fitting-the-decay-and-spam" },
    { label: "Trapped-Ion Qubit (dictionary)", href: "/dictionary/trapped-ion-qubit" },
  ],
  sources: [
    { label: "A. Erhard, J. J. Wallman et al., “Characterizing large-scale quantum computers via cycle benchmarking”, arXiv:1902.08543", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the protocol, the fidelity formula, the SPAM-robustness and scaling claims, the 2–10 qubit trapped-ion results (Table I), the four-qubit subset test, and the remarks on tomography, direct fidelity estimation and RB.", href: "https://arxiv.org/abs/1902.08543" },
    { label: "J. J. Wallman, J. Emerson, “Noise tailoring for scalable quantum computation via randomized compiling”, arXiv:1512.01098", note: "arXiv abstract page and PDF opened 9 December 2026 (for batch 31). Source of randomized compiling, which CB uses to absorb the random Pauli layers.", href: "https://arxiv.org/abs/1512.01098" },
    { label: "QuantumAtlas calculation", note: "SPAM-cancellation example, per-qubit error estimates and MS-fidelity ratios computed with NumPy on 9 December 2026. The SPAM factor A = 0.85 is illustrative." },
  ],
};
