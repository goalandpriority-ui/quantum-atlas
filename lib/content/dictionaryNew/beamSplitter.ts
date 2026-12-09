import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const beamSplitter: DictionaryTerm = {
  slug: "beam-splitter",
  term: "Beam Splitter",
  shortDefinition: "An optical element that partly reflects and partly transmits light, mixing two input modes into two output modes. In quantum optics it is described by a 2 × 2 unitary matrix, and networks of beam splitters and phase shifters can realise any linear transformation of many photonic modes.",
  category: "Hardware & Errors",
  definition: "Physically a beam splitter is a semi-reflective mirror, a pair of coupled waveguides on a chip, or any device in which two light paths exchange part of their amplitude. A photon arriving in one input leaves in one of two outputs with probabilities R (reflectivity) and T = 1 − R (transmissivity) for a lossless device. What makes it a quantum element is that it acts on amplitudes, not probabilities: two photons arriving together can interfere, and the beam splitter never changes the total number of photons. Combined with phase shifters, beam splitters form interferometers. A single Mach–Zehnder interferometer acts as a programmable beam splitter, and a mesh of them can implement any unitary transformation of N optical modes. This is the basis of linear-optics quantum computing, boson sampling and programmable photonic chips. Because photons do not interact directly, beam splitters alone give only linear transformations; entangling gates between photonic qubits need extra photons and measurement and succeed only with some probability.",
  technicalDefinition: "Kok et al. write the lossless beam splitter, in their Eq. (4), as â†_out = cos θ â†_in + i e^{−iφ} sin θ b̂†_in and b̂†_out = i e^{iφ} sin θ â†_in + cos θ b̂†_in. Here R = sin²θ, T = cos²θ, and the phase φ is usually set to 0 or π/2. The transformation commutes with the total photon number, so photons are conserved. A polarisation rotation obeys the same mathematics with the two polarisations in place of two spatial modes, and a polarising beam splitter routes horizontal and vertical polarisation to different outputs. Any N × N unitary on optical modes can be built from at most N(N − 1)/2 beam splitters and phase shifters (Reck decomposition, as reviewed by Kok et al.). Clements et al. found a rectangular arrangement with the same element count but optical depth N rather than 2N − 3, half the footprint and better loss tolerance.",
  analogy: "Two roads merging into a roundabout with two exits. A single car takes exit A with some probability and exit B otherwise. But photons are not cars: if two identical photons arrive at a 50:50 roundabout at the same moment, the routes in which they leave by different exits cancel each other, and they always leave together.",
  useCases: [
    "Building Mach–Zehnder interferometers that act as single-qubit gates on dual-rail photonic qubits",
    "Programmable photonic chips that implement arbitrary N-mode unitaries",
    "Boson sampling and Hong-Ou-Mandel interference experiments",
    "Probabilistic entangling gates in linear-optics quantum computing",
    "Measuring the indistinguishability of single-photon sources",
  ],
  relatedTerms: [
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "unitary-operator", term: "Unitary Operator" },
  ],
  misconceptions: [
    "A beam splitter is not a random coin flip for each photon. It applies a unitary to amplitudes, so two-photon outcomes can cancel or add.",
    "The relative phase between reflected and transmitted light is a convention (Kok et al. use φ = 0 or π/2); different conventions describe the same physics.",
    "A non-50:50 beam splitter is not useless for interference, but two-photon cancellation is complete only at R = T = 1/2.",
    "Beam splitters alone cannot make deterministic two-qubit gates between photons. Entangling gates require extra photons, detection and, for higher success, feed-forward (Kok et al.).",
  ],
  comparison: [
    "Beam splitter: 2 × 2 unitary on two modes; the basic element.",
    "Mach–Zehnder interferometer: two 50:50 couplers with a phase shift between them, acting as a beam splitter of programmable reflectivity (Clements et al.).",
    "Polarising beam splitter: separates horizontal and vertical polarisation into two paths; used in parity checks and polarisation-encoded gates (Kok et al.).",
    "Reck mesh vs Clements mesh: same N(N − 1)/2 elements, optical depth 2N − 3 vs N (Clements et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Transformation (Kok et al. Eq. 4)", value: "â†_out = cos θ â†_in + i e^{−iφ} sin θ b̂†_in; R = sin²θ, T = cos²θ" },
    { label: "Number conservation", value: "Total photon number is unchanged by a lossless beam splitter" },
    { label: "Universal mesh", value: "Any N × N unitary from N(N − 1)/2 beam splitters and phase shifters" },
    { label: "Clements design", value: "Optical depth N vs 2N − 3 for Reck; half the footprint; more robust to loss" },
    { label: "Theory history (Kok et al.)", value: "Lossless theory by Zeilinger (1981) and Fearn and Loudon (1987); lossy beam splitters by Barnett et al. (1989)" },
  ],
  article: [
    {
      h: "The beam splitter as a 2 × 2 unitary",
      p: [
        "In the review by Kok et al. a beam splitter is defined by how it transforms the creation operators of its two input modes. The angle θ sets the splitting ratio and φ sets a relative phase. Writing the coefficients as a matrix gives [[cos θ, i e^{−iφ} sin θ], [i e^{iφ} sin θ, cos θ]], which is unitary for any θ and φ. Unitarity is what keeps the device lossless: no amplitude disappears, and the total photon number going in equals the number coming out.",
        "Reflectivity is R = sin²θ. θ = π/4 gives a 50:50 splitter, θ = π/6 gives R = 0.25 and θ = π/8 gives R ≈ 0.146. The review notes that the same equations describe a polarisation rotation, with horizontal and vertical polarisation playing the role of the two paths, and that a polarising beam splitter instead sends each polarisation to its own output.",
      ],
      formula: [
        "â†_out = cos θ â†_in + i e^{−iφ} sin θ b̂†_in",
        "b̂†_out = i e^{iφ} sin θ â†_in + cos θ b̂†_in",
        "R = sin²θ,  T = cos²θ,  R + T = 1",
      ],
    },
    {
      h: "Two-photon interference",
      p: [
        "If one photon enters each input of a 50:50 beam splitter, Kok et al. show that the output is (|2,0⟩ − |0,2⟩)/√2: both photons leave together, never one in each output. The amplitude for one photon in each output is the sum of 'both transmitted', proportional to cos²θ, and 'both reflected', proportional to −sin²θ. At θ = π/4 these are equal and opposite and cancel, regardless of φ. This is the Hong-Ou-Mandel effect and is the reason indistinguishable photons can be used for quantum logic.",
        "For a lossless splitter with general R, the probability of a coincidence (one photon in each output) is (T − R)² for perfectly identical photons and T² + R² for fully distinguishable ones. The visibility of the coincidence dip, 1 − (T − R)²/(T² + R²), therefore measures how well a non-ideal splitter can still show interference.",
      ],
      formula: ["P₁₁(identical) = (T − R)²", "P₁₁(distinguishable) = T² + R²", "V = 1 − (T − R)² / (T² + R²)"],
    },
    {
      h: "From single splitters to universal meshes",
      p: [
        "Kok et al. review the result that any unitary transformation of N optical modes can be built from no more than N(N − 1)/2 beam splitters and phase shifters, arranged as a triangle (the Reck design). Each element can be a Mach–Zehnder interferometer, which is two fixed 50:50 couplers with a tunable phase between them: tuning the phase tunes the effective reflectivity.",
        "Clements et al. found a rectangular arrangement that uses the same number of elements. In the Reck triangle the longest path crosses 2N − 3 elements; in the rectangle every path crosses N. For N = 9 that is 15 versus 9. The rectangle occupies half the physical footprint, and because of its greater symmetry, the authors found it significantly more robust to optical losses.",
      ],
      table: {
        head: ["N modes", "Elements N(N − 1)/2", "Reck depth 2N − 3", "Clements depth N", "Reck 0.99^(2N−3)", "Clements 0.99^N"],
        rows: [
          ["6", "15", "9", "6", "0.914", "0.941"],
          ["12", "66", "21", "12", "0.810", "0.886"],
          ["20", "190", "37", "20", "0.689", "0.818"],
          ["50", "1225", "97", "50", "0.377", "0.605"],
        ],
        caption: "Transmission along the longest path assuming 1% loss per element. This simple depth model is a QuantumAtlas calculation; Clements et al.'s own loss analysis also accounts for the design's symmetry.",
      },
    },
    {
      h: "Why photonic gates are probabilistic",
      p: [
        "Photons do not interact with each other in a beam splitter, so a network of beam splitters cannot by itself make two photonic qubits interact. Knill, Laflamme and Milburn (2001) showed that adding single-photon ancillas and photon-number-resolving detection makes entangling gates possible, at the cost of success probability. Kok et al. summarise the numbers: the KLM nonlinear-sign (NS) gate succeeds with probability 1/4; without feed-forward an NS gate cannot do better than 1/4, and the general upper bound is 1/2; a simpler NS gate from Ralph et al. succeeds with (3 − √2)/7; and a post-selected CNOT gate of Ralph et al., built from beam splitters of reflectivity 1/3 and polarising beam splitters, succeeds with 1/9.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Splitting ratio from the angle θ",
      setup: "Using R = sin²θ, find R for θ = π/4, π/6, π/8 and π/12.",
      steps: [
        "θ = π/4: R = 0.500.",
        "θ = π/6: R = 0.250.",
        "θ = π/8: R = 0.146.",
        "θ = π/12: R = 0.067.",
      ],
      result: "A single parameter, θ, sets the ratio; the phase φ does not change R. QuantumAtlas arithmetic.",
    },
    {
      title: "Coincidence-dip visibility for imperfect splitters",
      setup: "Compute V = 1 − (T − R)²/(T² + R²) for R = 0.48, 0.40 and 0.30.",
      steps: [
        "R = 0.48: (0.04)² = 0.0016; T² + R² = 0.5008; V = 0.997.",
        "R = 0.40: (0.20)² = 0.040; T² + R² = 0.520; V = 0.923.",
        "R = 0.30: (0.40)² = 0.160; T² + R² = 0.580; V = 0.724.",
      ],
      result: "A 2-point error in R costs only 0.3% visibility, but a 48:52 → 70:30 change costs over a quarter. The loss is quadratic in the error. QuantumAtlas arithmetic.",
    },
    {
      title: "Checking unitarity",
      setup: "For θ = 0.7 and φ = 0.3, multiply U = [[cos θ, i e^{−iφ} sin θ], [i e^{iφ} sin θ, cos θ]] by its conjugate transpose.",
      steps: [
        "Diagonal: cos²θ + sin²θ = 1.",
        "Off-diagonal: cos θ · (−i e^{−iφ} sin θ) + i e^{−iφ} sin θ · cos θ = 0.",
        "NumPy gives the identity matrix to 12 decimal places.",
      ],
      result: "Unitary for any θ and φ, so no probability is lost. QuantumAtlas calculation.",
    },
    {
      title: "Cost of a controlled-Z from two NS gates",
      setup: "With the Ralph et al. NS gate at p = (3 − √2)/7, what is the success probability of two NS gates used together, and the expected number of attempts?",
      steps: [
        "p = (3 − 1.4142)/7 = 0.2265.",
        "Two independent NS gates: p² = 0.0513.",
        "Expected attempts: 1/0.0513 = 19.5.",
      ],
      result: "About one success in twenty attempts, which is why linear-optics schemes need many ancilla photons and fast feed-forward. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What is R for θ = π/3?", a: "sin²(π/3) = 0.75." },
    { q: "Why does a lossless beam splitter conserve photon number?", a: "Its transformation is unitary and commutes with the total number operator; it only redistributes photons between the two modes." },
    { q: "Two identical photons hit a 50:50 splitter, one in each input. What is the probability they leave in different outputs?", a: "Zero: the both-transmitted and both-reflected amplitudes cancel." },
    { q: "How many beam splitters are needed for a general 8-mode unitary?", a: "At most 8 × 7 / 2 = 28." },
    { q: "Why does the Clements design suffer less loss than Reck?", a: "Its longest path crosses N elements rather than 2N − 3, and its layout is more symmetric." },
  ],
  tryIt: [
    { label: "Photonic Qubit Lab", href: "/photonic-lab" },
    { label: "Guide: beam splitters and the Mach–Zehnder qubit", href: "/photonic-lab/beam-splitters-and-the-mach-zehnder-qubit" },
    { label: "Guide: Hong-Ou-Mandel and bunching", href: "/boson-sampling-lab/hong-ou-mandel-and-bunching" },
    { label: "Guide: the nonlinear sign gate and KLM", href: "/photonic-lab/the-nonlinear-sign-gate-and-klm" },
  ],
  sources: [
    { label: "P. Kok et al., “Linear optical quantum computing”, Rev. Mod. Phys. 79, 135 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Eq. (4), R and T, number conservation, history, HOM output state and gate success probabilities.", href: "https://arxiv.org/abs/quant-ph/0512071" },
    { label: "W. R. Clements et al., “An optimal design for universal multiport interferometers” (arXiv:1603.08788)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of optical depth, footprint and loss-tolerance comparison.", href: "https://arxiv.org/abs/1603.08788" },
    { label: "E. Knill, R. Laflamme and G. J. Milburn, “Efficient linear optics quantum computation” (arXiv:quant-ph/0006088)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0006088" },
    { label: "QuantumAtlas calculation", note: "Splitting ratios, coincidence visibilities, unitarity check, mesh losses and NS-gate costs computed with NumPy on 9 December 2026." },
  ],
};
