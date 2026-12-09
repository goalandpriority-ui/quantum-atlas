import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumProcessTomography: DictionaryTerm = {
  slug: "quantum-process-tomography",
  term: "Quantum Process Tomography",
  shortDefinition: "A procedure that reconstructs the complete description of a quantum operation, its process (χ) matrix, by preparing a basis of input states, sending each through the operation, and doing state tomography on every output. It gives everything about the process, at a cost that grows as d⁴ = 16ⁿ for n qubits, and it assumes the inputs and measurements are themselves accurate.",
  category: "Benchmarks & Metrics",
  definition: "Measuring a single number like fidelity tells you how good a gate is, but not what is wrong with it. Quantum process tomography (QPT) aims for the full answer: a matrix that predicts what the operation does to any input state. The idea, laid out by Chuang and Nielsen in 1996, uses the fact that quantum operations are linear. If you know what the operation does to enough independent input states, you know what it does to all of them. So you prepare a set of inputs that span the space of density matrices (four for one qubit, sixteen for two), apply the operation to each, and reconstruct each output with state tomography. Linear algebra then turns those outputs into the process matrix χ, from which fidelities, error types and an operator-sum description can all be read. The catch is cost: the number of measurements grows as the fourth power of the dimension, and the method assumes the state preparations and measurements used are much better than the operation being measured.",
  technicalDefinition: "Chuang and Nielsen (arXiv:quant-ph/9610001) write an operation on an N-dimensional system as E(ρ) = Σ_(mn) Ã_m ρ Ã_n† χ_mn for a fixed operator basis {Ã_m}; χ has N⁴ − N² independent real parameters for a trace-preserving map. Choosing linearly independent inputs ρ_j (1 ≤ j ≤ N²), measuring E(ρ_j) by state tomography and inverting the linear relation β·χ = λ gives χ; diagonalising χ yields Kraus operators. For one qubit with Ã = {I, X, −iY, Z}, χ = Λ [[ρ′₁, ρ′₂], [ρ′₃, ρ′₄]] Λ with Λ = ½[[I, X], [X, −I]], where ρ′ are the outputs for |0⟩⟨0|, |0⟩⟨1|, |1⟩⟨0|, |1⟩⟨1|. Mohseni, Rezakhani and Lidar (arXiv:quant-ph/0702131) count d⁴ ensemble measurements for standard QPT and compare it with ancilla-assisted (AAPT) and direct (DCQD) schemes.",
  analogy: "Characterising an unknown audio filter by playing a complete set of test tones through it and recording what comes out. Because the filter is linear, the responses to the test tones predict its response to any music. Quantum process tomography does the same with a complete set of quantum test states, but each 'recording' is itself a full state tomography, so the work multiplies quickly.",
  useCases: [
    "Characterising one- and two-qubit gates in early experiments, such as O'Brien et al.'s optical CNOT",
    "Diagnosing the type of error: coherent rotation, dephasing, depolarising or amplitude damping",
    "Measuring teleported or distributed gates, as in Main et al.'s two-module ion experiment",
    "Teaching and validating simulations, where inputs and measurements are ideal",
  ],
  relatedTerms: [
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
    { slug: "gate-set-tomography", term: "Gate Set Tomography" },
    { slug: "choi-matrix", term: "Choi Matrix" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "pauli-transfer-matrix", term: "Pauli Transfer Matrix" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "spam-errors", term: "SPAM Errors" },
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
  ],
  misconceptions: [
    "QPT does not measure the gate in isolation. Its inputs and measurements are made with real, imperfect operations; Magesan et al. call the assumption that they are much better than the process often unrealistic.",
    "A raw linear inversion need not give a physical process. Statistical noise can produce a χ that is not completely positive; O'Brien et al. used maximum-likelihood estimation to obtain a physical process matrix.",
    "QPT is not practical beyond a few qubits. Magesan et al. note it had been applied to up to three coupled qubits; standard QPT needs d⁴ measurements, 4,096 for three qubits.",
    "The process fidelity and the average gate fidelity are different numbers. They are related by F_avg = (dF_p + 1)/(d + 1).",
  ],
  comparison: [
    "Standard QPT vs ancilla-assisted QPT: AAPT replaces the d² separate inputs with a single entangled input of system plus ancilla (O'Brien et al.; Mohseni et al.).",
    "Standard QPT vs DCQD: Mohseni et al. conclude SQPT is most efficient when two-body interactions are not naturally available (e.g. photons); DCQD is more efficient when controllable two-body interactions exist.",
    "QPT vs gate set tomography: QPT trusts its fiducial states and measurements; GST estimates them alongside the gates.",
    "QPT vs randomized benchmarking: QPT gives the full process but is sensitive to SPAM and scales as d⁴; RB gives one average error rate, robustly and efficiently.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Prescription", value: "Chuang & Nielsen, arXiv:quant-ph/9610001 (1996)" },
    { label: "Parameters (trace-preserving)", value: "N⁴ − N²; 12 for one qubit, 240 for two" },
    { label: "Measurements (standard QPT)", value: "d⁴: 16 (1 qubit), 256 (2), 4,096 (3)" },
    { label: "Optical CNOT (O'Brien et al.)", value: "256 settings; process fidelity 0.87; average gate fidelity 0.90" },
    { label: "Main limitation", value: "Assumes accurate preparations and measurements" },
  ],
  article: [
    {
      h: "The Chuang–Nielsen prescription",
      p: [
        "Chuang and Nielsen set out to describe a quantum black box: an arbitrary open system with an input state and an output state. Because the map from input to output is linear, it is fixed by its action on a basis of N² linearly independent density matrices. Convenient choices are the matrix units |n⟩⟨m|; outputs for the off-diagonal units, which are not physical states, are obtained by linear combination from outputs for states such as |+⟩ and |+i⟩.",
        "To turn the outputs into something interpretable, they fix a basis of operators Ã_m and write the operation as a sum over pairs of them weighted by a matrix χ. A general linear map on N × N matrices has N⁴ independent parameters; trace preservation removes N², leaving N⁴ − N². Once χ is known, diagonalising it gives an operator-sum (Kraus) representation. For one and two qubits they give explicit constructions; for one qubit the whole calculation reduces to a 2 × 2 block sandwich with a fixed matrix Λ.",
      ],
      formula: [
        "E(ρ) = Σ_(m,n) χ_mn Ã_m ρ Ã_n†",
        "One qubit, Ã = {I, X, −iY, Z}:  χ = Λ [[ρ′₁, ρ′₂], [ρ′₃, ρ′₄]] Λ,  Λ = ½ [[I, X], [X, −I]]",
        "E(|0⟩⟨1|) = E(|+⟩⟨+|) + i·E(|+i⟩⟨+i|) − ½(1 + i)[E(|0⟩⟨0|) + E(|1⟩⟨1|)]",
      ],
    },
    {
      h: "How the cost grows",
      p: [
        "Mohseni, Rezakhani and Lidar count resources for standard QPT. It prepares d² linearly independent inputs and, for each, measures the expectation values of d² fixed operators to do state tomography of the output, so d⁴ ensemble measurements in total. O'Brien et al. state the same for their optical CNOT: inputs and measurement projectors must each form a basis with d² = 2²ⁿ elements, so a two-qubit gate needs 256 settings.",
        "The same paper compares alternatives. Ancilla-assisted process tomography uses one input state of system plus ancilla instead of d² separate inputs. Direct characterisation of quantum dynamics (DCQD) uses entanglement with an ancilla and specific measurements to read process elements more directly. Their conclusion is platform-dependent: where two-body interactions are not naturally available, as with photons, standard QPT is the most efficient; where controllable two-body interactions exist, DCQD needs fewer configurations.",
      ],
      table: {
        head: ["Qubits n", "d = 2ⁿ", "Parameters d⁴ − d²", "Measurements d⁴", "Pauli-basis settings 4ⁿ × 3ⁿ"],
        rows: [
          ["1", "2", "12", "16", "12"],
          ["2", "4", "240", "256", "144"],
          ["3", "8", "4,032", "4,096", "1,728"],
          ["4", "16", "65,280", "65,536", "20,736"],
          ["5", "32", "1,047,552", "1,048,576", "248,832"],
        ],
        caption: "Parameter and measurement counts follow Chuang & Nielsen and Mohseni et al.; the last column assumes 4 input states and 3 measurement bases per qubit, a common QuantumAtlas illustration of an over-complete scheme. Each setting also needs many repeated shots.",
      },
    },
    {
      h: "A worked experiment: O'Brien et al.'s CNOT",
      p: [
        "O'Brien et al. characterised a linear-optics CNOT gate operating with coincidence detection. They used maximum-likelihood estimation to turn the data into a physical process matrix, then reported an average gate fidelity of 0.90, an average purity of 0.83 and an entangling capability of 0.73. The process fidelity with the ideal CNOT, F_p = Tr(χ_CNOT χ̃), was 0.87, which in the CNOT basis is simply the height of one corner element of the process matrix. The process matrix predicted the measured output states for all 16 inputs with average fidelity 0.95.",
        "They also noted limits that still apply: they could not put an error bar on F_p because repeating the constrained fit many times with simulated noise was too slow, and they pointed out that F_p alone needs only d² parameters, so it could be estimated with far fewer settings than full QPT.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Process tomography of an over-rotated X gate",
      setup: "Simulate perfect-SPAM QPT of R_x(π + ε) with ε = 0.1 rad using Chuang and Nielsen's one-qubit formula: inputs |0⟩, |1⟩, |+⟩, |+i⟩; build ρ′₂ and ρ′₃ by linearity; compute χ in the basis {I, X, −iY, Z}.",
      steps: [
        "Diagonal of χ: (χ_II, χ_XX, χ_YY, χ_ZZ) = (0.0025, 0.9975, 0, 0).",
        "These equal sin²(ε/2) = 0.0025 and cos²(ε/2) = 0.9975.",
        "Off-diagonal χ_IX = −0.0499i (and χ_XI = +0.0499i), with magnitude sin(ε/2)cos(ε/2).",
        "Process fidelity with the ideal X: F_p = χ_XX = 0.9975; average gate fidelity (2F_p + 1)/3 = 0.9983.",
      ],
      result: "A coherent error shows up as a small diagonal weight on I plus a large off-diagonal coherence between I and X. The off-diagonal term is what distinguishes a rotation from random noise of the same fidelity. QuantumAtlas simulation (NumPy), checked against direct calculation.",
    },
    {
      title: "Adding depolarising noise to the same gate",
      setup: "Apply 3% depolarising noise, E(ρ) → 0.97·E(ρ) + 0.03·Tr(ρ)I/2, after the over-rotated gate and redo the reconstruction.",
      steps: [
        "Depolarising noise adds weight 0.03/4 = 0.0075 to each Pauli term.",
        "Diagonal of χ: (0.0099, 0.9751, 0.0075, 0.0075).",
        "F_p = χ_XX = 0.9751; F_avg = 0.9834.",
      ],
      result: "Stochastic noise populates the Y and Z diagonal entries that the pure rotation left empty, so the χ matrix separates the two error types even when they are mixed. QuantumAtlas simulation with illustrative ε and noise level.",
    },
    {
      title: "Converting O'Brien et al.'s process fidelity",
      setup: "O'Brien et al. report F_p = 0.87 for their CNOT. Use F_avg = (dF_p + 1)/(d + 1) with d = 4.",
      steps: [
        "(4 × 0.87 + 1)/5 = 4.48/5 = 0.896.",
      ],
      result: "0.896 ≈ 0.90, matching the average gate fidelity in their abstract. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "How many independent real parameters does a trace-preserving two-qubit process have?", a: "N⁴ − N² with N = 4: 256 − 16 = 240." },
    { q: "Why can QPT use non-physical inputs like |0⟩⟨1|?", a: "The map is linear, so its action on |0⟩⟨1| can be computed from its action on physical states such as |0⟩, |1⟩, |+⟩ and |+i⟩." },
    { q: "How many measurement settings did O'Brien et al. say a two-qubit QPT needs?", a: "256 (16 inputs × 16 measurement projectors)." },
    { q: "What does a large off-diagonal χ_IX element indicate?", a: "Coherence between the identity and X components, i.e. a coherent rotation error about X rather than random X flips." },
    { q: "According to Mohseni et al., when is standard QPT the most efficient scheme?", a: "When two-body interactions are not naturally available in the system, for example with photons." },
  ],
  tryIt: [
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Process tomography and readout error (guide)", href: "/tomography-lab/process-tomography-and-readout-error" },
    { label: "Statistical error and shot noise (guide)", href: "/tomography-lab/statistical-error-and-shot-noise" },
  ],
  sources: [
    { label: "I. L. Chuang, M. A. Nielsen, “Prescription for experimental determination of the dynamics of a quantum black box”, arXiv:quant-ph/9610001", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the χ-matrix formulation, the N⁴ − N² parameter count, the input-basis method, the Kraus extraction and the one-qubit Λ construction.", href: "https://arxiv.org/abs/quant-ph/9610001" },
    { label: "M. Mohseni, A. T. Rezakhani, D. A. Lidar, “Quantum Process Tomography: Resource Analysis of Different Strategies”, arXiv:quant-ph/0702131", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the d⁴ measurement count and the SQPT/AAPT/DCQD comparison and conclusion.", href: "https://arxiv.org/abs/quant-ph/0702131" },
    { label: "J. L. O'Brien et al., “Quantum process tomography of a controlled-not gate”, arXiv:quant-ph/0402166", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 256 settings, maximum-likelihood reconstruction, F_p = 0.87, average gate fidelity 0.90, purity 0.83, entangling capability 0.73, the 0.95 prediction fidelity and the F_avg–F_p relation.", href: "https://arxiv.org/abs/quant-ph/0402166" },
    { label: "E. Magesan, J. M. Gambetta, J. Emerson, “Robust randomized benchmarking of quantum processes”, arXiv:1009.3639", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the remarks that QPT had been applied to up to three coupled qubits and assumes low-error preparations and measurements.", href: "https://arxiv.org/abs/1009.3639" },
    { label: "QuantumAtlas calculation", note: "χ matrices, fidelities and resource counts computed with NumPy on 9 December 2026. The over-rotation and depolarising strengths are illustrative." },
  ],
};
