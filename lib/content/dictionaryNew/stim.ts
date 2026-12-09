import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and Stim 1.16.0 on 9 Dec 2026.
export const stim: DictionaryTerm = {
  slug: "stim",
  term: "Stim",
  shortDefinition: "An open-source simulator for stabilizer (Clifford) circuits, written by Craig Gidney at Google and described in a 2021 paper in Quantum. It is built for quantum error correction: it samples millions of noisy shots of circuits with thousands of qubits, and turns a noisy circuit into a detector error model that decoders can use.",
  category: "Software & Tools",
  definition: "Stim is a program and Python package (pip install stim) that simulates quantum circuits made only of Clifford gates, Pauli noise and measurements. By the Gottesman–Knill theorem such circuits can be simulated efficiently on a classical computer, and most error-correction circuits, such as surface-code memory experiments, are of this kind. Gidney's paper reports that, with no prior knowledge of the code, Stim analysed a distance-100 surface-code circuit with 20,000 qubits, 8 million gates and 1 million measurements in 15 seconds, then sampled full shots at about 1 kHz. Three ideas make this possible. Deterministic measurements cost linear rather than quadratic time, because Stim tracks the inverse of the circuit's stabilizer tableau. The code uses 256-bit SIMD instructions and a cache-friendly memory layout. And after one expensive reference sample, further samples come from cheap Pauli-frame simulations run hundreds at a time. Circuits are written in a minimal text format, one gate per line, such as 'H 0' and 'CNOT 0 1', extended with annotations like DETECTOR and OBSERVABLE_INCLUDE that say which measurement parities an error-correction experiment checks. Stim's README lists its limits: no non-Clifford gates such as T or Toffoli, and only Pauli noise channels in circuits.",
  technicalDefinition: "Stim combines two simulators (Gidney, arXiv:2103.02202). A stabilizer-tableau simulator, related to Aaronson and Gottesman's CHP, stores the inverse tableau so that a measurement whose start-of-time observable contains only Z terms is resolved in O(n) time; earlier tableau simulators took Θ(n²). It produces one noiseless reference sample. A Pauli-frame simulator then tracks, for each shot, which qubits have been bit- or phase-flipped relative to that reference: Clifford gates conjugate the frame, Pauli noise multiplies into it, and resets and measurements randomise its Z part with probability ½, which makes reference samples interchangeable. A frame costs O(n) bits and O(1) time per gate, and Stim updates 256 frames per SIMD instruction. In the circuit file format, rec[−k] refers to the k-th most recent measurement; a DETECTOR is a set of measurements whose parity is deterministic without noise, and OBSERVABLE_INCLUDE marks measurements whose parity is a logical observable. circuit.detector_error_model() lists every independent error mechanism with its probability and the detectors and observables it flips.",
  analogy: "Proofreading a long document that you already have a clean copy of. Instead of re-reading every page for every typo pattern, you keep the clean copy and track only the differences. Stim keeps one clean run of the circuit and, for each noisy shot, tracks only which qubits differ from it.",
  useCases: [
    "Estimating logical error rates and thresholds of surface codes and other stabilizer codes",
    "Generating detector error models that configure matching and union-find decoders",
    "Checking that a hand-written syndrome-extraction circuit has deterministic detectors",
    "Teaching: reproducing textbook error-correction results in a few lines of Python",
  ],
  relatedTerms: [
    { slug: "gottesman-knill-theorem", term: "Gottesman–Knill Theorem" },
    { slug: "stabilizer-state", term: "Stabilizer State" },
    { slug: "pauli-frame", term: "Pauli Frame" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "repetition-code", term: "Repetition Code" },
    { slug: "decoder", term: "Decoder" },
    { slug: "openqasm", term: "OpenQASM" },
  ],
  misconceptions: [
    "Stim is not a general quantum simulator. A circuit containing a T gate cannot be simulated with it; its README lists non-Clifford gates as unsupported.",
    "Fast sampling does not mean Stim decodes. It produces detection events and an error model; decoding is done by separate tools that read the model.",
    "A DETECTOR is not a measurement. It is an annotation naming measurements whose parity should be fixed when there is no noise; a 1 in a detector sample means that parity flipped.",
    "Non-Pauli noise such as amplitude damping cannot be written directly into a Stim circuit. The README says such noise needs a manually driven TableauSimulator.",
  ],
  comparison: [
    "Stim vs state-vector simulators: state vectors handle any gate but need 2ⁿ amplitudes; Stim handles only Clifford circuits but scales to tens of thousands of qubits.",
    "Stim vs CHP: both use stabilizer tableaux, but Gidney reports measurement cost cut from quadratic to linear for deterministic measurements, plus SIMD and Pauli-frame batching.",
    "Stim format vs OpenQASM: Gidney chose a minimal line-by-line format because OpenQASM's functions, named variables and includes would take long to implement, and OpenQASM was changing version.",
    "Stim vs graph-state simulators: in Gidney's benchmarks, Anders and Briegel's graphsim did better on multi-level distillation circuits made of independent pieces.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Author and paper", value: "Craig Gidney (Google), Quantum 2021, arXiv:2103.02202" },
    { label: "Benchmark reported", value: "Distance-100 surface code: 20,000 qubits, 8 million gates, 1 million measurements analysed in 15 s, then about 1 kHz sampling" },
    { label: "Key algorithmic change", value: "Deterministic measurement in linear rather than quadratic time" },
    { label: "Licence and install", value: "Apache 2; pip install stim (PyPI version 1.16.0 on 9 December 2026)" },
    { label: "Main limits", value: "Clifford gates and Pauli noise only (README)" },
  ],
  article: [
    {
      h: "How Stim gets its speed",
      p: [
        "Gidney's paper starts from a time budget: with a million gates and a 2 GHz processor, a simulator has about 200 clock cycles per gate, and a general n-qubit stabilizer state needs at least about n²/2 bits, megabytes for 15,000 qubits. Previous tableau simulators such as CHP, graph-state simulators and the CH form all take Θ(n²) time per measurement in the worst case.",
        "Stim's first change is to store the inverse of the circuit's tableau. A current-time measurement of Z on one qubit maps back to an observable at the start of time. If that observable has only Z terms, the result is fixed by the initial |0…0⟩ state and can be read in linear time. Surface-code circuits are full of such deterministic measurements, which is why Stim's scaling looks better on surface codes than on Bacon–Shor codes, where fewer measurements are deterministic.",
        "The second change is low-level: 256-bit AVX instructions over contiguous memory, with Pauli-product multiplication reduced to 11 bitwise operations per group. The third is Pauli-frame sampling. After one noiseless reference sample, each further shot is a frame that records flips relative to it, and Stim vectorises across 256 frames at once rather than within one. In Gidney's bulk-sampling benchmark this put Stim ahead of the other tools by many orders of magnitude when thousands of samples were collected.",
      ],
    },
    {
      h: "The circuit format, detectors and observables",
      p: [
        "A Stim circuit is a list of lines. 'H 0' applies a Hadamard to qubit 0, 'CNOT 0 1' a CNOT, 'M 0 1 2' measures three qubits. Gates broadcast over several targets, # starts a comment, and REPEAT K { … } repeats a block, which Gidney notes drastically reduces some file sizes. Noise is written as operations such as X_ERROR(p) or DEPOLARIZE2(p).",
        "Error correction needs more than raw measurements. The file-format documentation describes DETECTOR and OBSERVABLE_INCLUDE as the most useful annotations: a detector lists measurement-record targets, such as rec[−1] for the latest result and rec[−2] for the one before, whose parity is deterministic without noise, and an observable lists those whose parity is the logical value being protected.",
        "From these annotations Stim builds a detector error model: each independent error mechanism, its probability, and which detectors and observables it flips. For the three-qubit example below, running Stim 1.16.0 printed three lines, error(0.1) D0, error(0.1) D0 D1 and error(0.1) D1 L0, one per data qubit. That model is the input a matching decoder needs.",
      ],
      formula: [
        "X_ERROR(0.1) 0 1 2",
        "M 0 1 2",
        "DETECTOR rec[-3] rec[-2]",
        "DETECTOR rec[-2] rec[-1]",
        "OBSERVABLE_INCLUDE(0) rec[-1]",
      ],
    },
    {
      h: "What our runs show",
      p: [
        "All numbers in this section come from running Stim 1.16.0 in the QuantumAtlas build container on 9 December 2026; timings depend on hardware and are given only for scale.",
        "A Bell circuit, H 0 then CNOT 0 1 then M 0 1, sampled 10,000 times gave first-qubit mean 0.508 and the two results agreed in every shot. The generated distance-5 rotated surface-code memory circuit with 5 rounds used 49 qubits, 120 detectors and 145 measurements; at 0.1% depolarising noise after each Clifford, 100,000 detector shots took about 0.11 s and 0.865% of detector bits fired. Its detector error model, with errors decomposed, had 1,953 mechanisms.",
      ],
      table: {
        head: ["Repetition code (generated)", "Qubits", "Detectors", "Detector firing rate, p = 0.01", "p = 0.05"],
        rows: [
          ["d = 3, 3 rounds", "5", "8", "2.91%", "13.4%"],
          ["d = 5, 5 rounds", "9", "24", "3.03%", "13.9%"],
          ["d = 7, 7 rounds", "13", "48", "3.09%", "14.1%"],
        ],
        caption: "QuantumAtlas run of stim.Circuit.generated('repetition_code:memory') with data depolarisation and measurement flips at probability p, 200,000 shots each. Firing rate grows with p, not with distance; distance protects the logical bit, not the detectors.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Majority vote on a three-qubit repetition code",
      setup: "QuantumAtlas run, Stim 1.16.0. The five-line circuit above, each data qubit flipped with p = 0.1, sampled 1,000,000 times.",
      steps: [
        "Single-qubit flip rate measured: 0.1006.",
        "Majority vote fails if two or three qubits flip: 3p² − 2p³ = 0.028.",
        "Measured failure rate of majority vote: 0.02807.",
        "Each detector fires when exactly one of its two qubits flips: 2p(1 − p) = 0.18; measured 0.1801 and 0.1798.",
      ],
      result: "Stim's samples match the binomial formulas; the logical error rate is 3.6 times lower than the physical rate at p = 0.1. QuantumAtlas run.",
    },
    {
      title: "Where the repetition code stops helping",
      setup: "QuantumAtlas calculation of 3p² − 2p³ for several physical error rates.",
      steps: [
        "p = 0.01: logical 0.0003, a 33-fold reduction.",
        "p = 0.05: logical 0.00725, about 7 times lower.",
        "p = 0.2: logical 0.104, only about 2 times lower.",
        "At p = 0.5 the formula gives 0.5: encoding gives no benefit at all.",
      ],
      result: "Encoding helps more the lower the physical error rate, the idea behind thresholds. QuantumAtlas calculation.",
    },
    {
      title: "Cycles per gate in Gidney's motivating problem",
      setup: "QuantumAtlas calculation with the numbers in Gidney's introduction: one million gates, 2 GHz clock, target 0.1 s.",
      steps: [
        "Cycles available in 0.1 s: 2 × 10⁹ × 0.1 = 2 × 10⁸.",
        "Per gate: 2 × 10⁸ / 10⁶ = 200 cycles.",
        "A Clifford gate in a tableau simulator touches Ω(n) bits; for n = 15,000 qubits that leaves 200/15,000 ≈ 0.013 cycles per qubit, close to the paper's 'roughly 0.01'.",
        "With 256-bit registers and about 3 bitwise AVX operations per cycle, as the paper notes, many qubits are processed per cycle.",
      ],
      result: "The arithmetic shows why vectorised bit operations were essential. QuantumAtlas calculation from the paper's figures.",
    },
  ],
  practice: [
    {
      q: "Can Stim simulate a circuit with a Toffoli gate?",
      a: "No. Only Clifford operations, Pauli noise and measurements are supported.",
    },
    {
      q: "In the Stim file format, what does rec[-2] mean?",
      a: "The second most recent measurement result.",
    },
    {
      q: "With p = 0.05 per data qubit, what is the majority-vote failure rate of a three-qubit repetition code?",
      a: "3(0.0025) − 2(0.000125) = 0.00725.",
    },
    {
      q: "Why does a Pauli-frame simulator need a reference sample?",
      a: "The frame only records flips relative to some state. To turn it into actual measurement results, it must be compared with a noiseless sample of the same circuit.",
    },
    {
      q: "Why did Gidney not adopt OpenQASM as Stim's input format?",
      a: "OpenQASM's functions, named variables and file includes would take long to implement, and the language was going through a breaking version change.",
    },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
  ],
  sources: [
    {
      label: "Gidney, Stim: a fast stabilizer circuit simulator, arXiv:2103.02202 (Quantum 5, 497, 2021)",
      note: "arXiv abstract page and PDF opened 9 December 2026. Distance-100 benchmark, three improvements, Pauli-frame method, input and output formats, benchmark comparisons.",
      href: "https://arxiv.org/abs/2103.02202",
    },
    {
      label: "Stim README, quantumlib/Stim on GitHub",
      note: "README opened 9 December 2026. Python package, detector error models, limitations (no non-Clifford gates, Pauli noise only).",
      href: "https://github.com/quantumlib/Stim",
    },
    {
      label: "Stim circuit file format documentation",
      note: "Opened 9 December 2026. Operations, DETECTOR and OBSERVABLE_INCLUDE annotations, rec[-k] targets, REPEAT blocks.",
      href: "https://github.com/quantumlib/Stim/blob/main/doc/file_format_stim_circuit.md",
    },
    {
      label: "Stim on PyPI",
      note: "PyPI JSON metadata opened 9 December 2026: version 1.16.0, Apache 2 licence.",
      href: "https://pypi.org/project/stim/",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Bell, repetition-code and surface-code circuits run with Stim 1.16.0, and binomial checks computed with NumPy on 9 December 2026.",
    },
  ],
};
