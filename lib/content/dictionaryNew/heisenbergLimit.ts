import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const heisenbergLimit: DictionaryTerm = {
  slug: "heisenberg-limit",
  term: "Heisenberg Limit",
  shortDefinition: "The best possible scaling of measurement precision with the resources used: an error that falls as 1/N with N probes (or N passes, or N photons), instead of the 1/√N of independent probes. Giovannetti, Lloyd and Maccone (2005) showed that 1/N is the general lower bound, reachable with entangled probes or by passing one probe N times.",
  category: "Applications",
  definition: "Measuring a phase, a frequency or a field means letting probes interact with the system and reading out what changed. If you use N independent probes, their errors average down like coin flips: the uncertainty shrinks as 1/√N, the standard quantum limit. Quantum mechanics allows better. If the N probes are entangled so that they act as one big probe, the phase they pick up is N times larger, and the error can shrink as 1/N. That scaling is called the Heisenberg limit, and Giovannetti, Lloyd and Maccone proved that nothing scales faster: it is the ultimate bound for any strategy using N applications of the unknown process. The gain is √N, which for a million probes is a factor of a thousand. The catch is noise. The states that reach the Heisenberg limit, such as GHZ states of atoms or NOON states of photons, are extremely fragile. Losing a single photon from a NOON state destroys its phase information. For any nonzero loss, the advantage at large N shrinks to a constant factor over the standard quantum limit. So the Heisenberg limit is a statement about what is possible in principle, and real devices sit somewhere between it and the standard quantum limit.",
  technicalDefinition: "For a parameter φ imprinted by U_φ = exp(−iφG), the quantum Cramér–Rao bound gives δφ ≥ 1/√(ν H), where ν is the number of repetitions and H is the quantum Fisher information, H = 4⟨ΔG²⟩ for pure states (Paris, arXiv:0804.2981). For N probes each with generator g of spectral range λ_M − λ_m, G = Σ g_i; product states give H ∝ N, the standard quantum limit δφ ∝ 1/√(νN), while an entangled state such as (|λ_M⟩^⊗N + |λ_m⟩^⊗N)/√2 gives H ∝ N² and Giovannetti, Lloyd and Maccone's bound δφ ≥ 1/[νN(λ_M − λ_m)]. In a Mach–Zehnder interferometer the optimal state with N photons is the NOON state (|N,0⟩ + |0,N⟩)/√2, giving δφ ≥ 1/(√ν N) (Giovannetti, Lloyd and Maccone, arXiv:1102.2318).",
  analogy: "Measuring the thickness of a sheet of paper. Measuring one sheet a hundred times and averaging cuts your error by ten. Stacking a hundred sheets and measuring the stack once cuts it by a hundred, because the thickness you are after is multiplied by a hundred while the ruler's error stays the same. Entangled probes are the stack. The danger is that if one sheet slips out of the stack, the measurement of the whole stack is ruined.",
  useCases: [
    "Setting the ultimate benchmark for quantum sensors such as clocks, magnetometers and interferometers",
    "Designing entangled probe states (GHZ, NOON, spin-squeezed) for phase estimation",
    "Sequential (multi-pass) phase estimation, which reaches 1/N scaling with a single probe",
    "Analysing how much quantum advantage survives realistic loss and decoherence",
  ],
  relatedTerms: [
    { slug: "standard-quantum-limit", term: "Standard Quantum Limit" },
    { slug: "quantum-fisher-information", term: "Quantum Fisher Information" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "mach-zehnder-interferometer", term: "Mach–Zehnder Interferometer" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "shot-noise", term: "Shot Noise" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
  ],
  misconceptions: [
    "The Heisenberg limit is not the Heisenberg uncertainty principle. It is a bound on how precision scales with resources; it is derived from the quantum Cramér–Rao bound and energy–time-type uncertainty relations, but it is a separate statement.",
    "Entanglement is not the only route. Giovannetti, Lloyd and Maccone show that a single probe passed N times through the unknown process (a multi-round protocol) reaches the same 1/N scaling, at the cost of N times more running time.",
    "Entangled measurements are not needed. The same paper proves that entanglement at the preparation stage helps, but entanglement at the measurement stage does not improve the scaling.",
    "Heisenberg scaling does not survive loss. Giovannetti, Lloyd and Maccone (2011) summarise that for any nonzero loss and large enough N, optimal phase sensing scales like shot noise, ∝ N^(−1/2), so quantum gains reduce to a constant factor.",
  ],
  comparison: [
    "Heisenberg limit vs standard quantum limit: 1/N versus 1/√N; the ratio √N is the most a quantum strategy can gain in scaling.",
    "Parallel entangled vs sequential: N entangled probes used once, or one probe used N times. Same scaling; the parallel version is N times faster, an example of entanglement converting spatial resources into time, in Giovannetti et al.'s words.",
    "NOON states vs squeezed light: NOON states reach 1/N but are created only in post-selected experiments and are destroyed by losing one photon; squeezed vacuum mixed with a coherent state approximates them and gives N^(−1) scaling in the average photon number (Giovannetti et al. 2011).",
    "Heisenberg limit vs practical limits: GEO 600 used squeezed light to beat shot noise by up to 3.5 dB, a constant-factor gain, not a change of scaling.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Scaling", value: "δφ ∝ 1/N (Heisenberg) vs 1/√N (standard quantum limit)" },
    { label: "Optimality", value: "Proved as the general lower bound by Giovannetti, Lloyd and Maccone, arXiv:quant-ph/0509179" },
    { label: "Optimal photonic state", value: "NOON state (|N,0⟩ + |0,N⟩)/√2 in a Mach–Zehnder interferometer" },
    { label: "Quantum Fisher information", value: "GHZ state of N qubits: H = N²; product state: H = N (QuantumAtlas calculation)" },
    { label: "With loss", value: "Asymptotically only a constant-factor gain over shot noise (Giovannetti et al., arXiv:1102.2318)" },
  ],
  article: [
    {
      h: "Where 1/N comes from",
      p: [
        "In quantum metrology, the unknown parameter φ enters through a unitary exp(−iφG). The quantum Cramér–Rao bound says that after ν repetitions the error is at least 1/√(νH), where H is the quantum Fisher information. For a pure state, H = 4⟨ΔG²⟩: four times the variance of the generator. Precision therefore depends on how widely the probe state is spread over the eigenvalues of G.",
        "For N independent qubits, G is a sum of N single-qubit generators, and the variances add: H grows like N. For an entangled GHZ state (|00…0⟩ + |11…1⟩)/√2, the state sits only on the two extreme eigenvalues of G, which are N times further apart; the variance is N² times larger. Our NumPy check gives H = 4, 16 and 64 for N = 2, 4 and 8 qubits in GHZ states, against H = 2, 4 and 8 for product states.",
        "Giovannetti, Lloyd and Maccone frame this with four strategies. Classical preparation and classical measurement, or classical preparation with entangled measurement, reach only 1/√N. Entangled preparation, with or without entangled measurement, reaches 1/N. So entanglement in the probe preparation is what matters.",
      ],
      formula: [
        "δφ ≥ 1 / √(ν H),   H = 4 ⟨ΔG²⟩",
        "Standard quantum limit: δφ ∝ 1 / √(νN)",
        "Heisenberg limit: δφ ≥ 1 / [ν N (λ_M − λ_m)]   (Giovannetti, Lloyd, Maccone 2005)",
      ],
    },
    {
      h: "NOON states and the photon version",
      p: [
        "In a Mach–Zehnder interferometer the phase difference between the two arms is generated by H = (a†a − b†b)/2. Giovannetti et al. (2011) explain that, with N photons, the optimal input is a NOON state (|N,0⟩ + |0,N⟩)/√2: all N photons in one arm or all in the other. The phase then appears multiplied by N, as e^{−iNφ/2}|N,0⟩ + e^{iNφ/2}|0,N⟩, and the bound becomes δφ ≥ 1/(√ν N). With coherent light of mean photon number N the same interferometer gives δφ = 1/√(νN).",
        "NOON states are hard to make. The review notes that they have only been produced with complicated optical schemes in post-selected experiments. States close to NOON states for large N can be made by mixing squeezed vacuum and coherent light on a beam splitter, and with proper estimation these reach N^(−1) scaling in the average photon number.",
        "Another route avoids entanglement entirely: send a single photon through the phase shifter many times, as in the sequential strategy. Giovannetti, Lloyd and Maccone prove no multi-round protocol can beat 1/N either.",
      ],
    },
    {
      h: "What loss does",
      p: [
        "The review gives a stark example: if one photon is lost incoherently from a NOON state, the state becomes an equal mixture of |N−1,0⟩ and |0,N−1⟩, which carries no phase information. A NOON state is only as good as the probability that every photon survives.",
        "More generally, results cited in the review show that for any nonzero loss and large N, the optimal precision scales like shot noise, ∝ N^(−1/2). Quantum strategies can still help, by a constant factor, in well-controlled settings such as gravitational-wave detection, but they give only very small gains in free-space target acquisition.",
        "The simple model in our second worked example shows why. If each photon survives with probability η, the useful information from a NOON state scales as η^N N², which grows at first and then collapses. For η = 0.9 the optimum is near N = 19, and beyond N = 35 the NOON state is worse than coherent light.",
      ],
      table: {
        head: ["Probe state", "Fisher information (N probes, no loss)", "Scaling of δφ"],
        rows: [
          ["N independent qubits in |+⟩", "N", "1/√N (standard quantum limit)"],
          ["GHZ state of N qubits", "N²", "1/N (Heisenberg limit)"],
          ["Coherent light, mean N photons", "N", "1/√N (shot noise)"],
          ["NOON state, N photons", "N²", "1/N"],
        ],
        caption: "QuantumAtlas calculation for the qubit rows; photonic rows follow the bounds stated in Giovannetti, Lloyd and Maccone (2011).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Fisher information of GHZ vs product states",
      setup: "QuantumAtlas calculation. Generator G = Σ Z_i/2 for N qubits. Compute H = 4⟨ΔG²⟩ for the product state |+⟩^⊗N and the GHZ state (|0…0⟩ + |1…1⟩)/√2.",
      steps: [
        "Product state: each qubit has ⟨ΔZ²/4⟩ = 1/4, so H = 4 × N/4 = N. NumPy: 2, 4, 8 for N = 2, 4, 8.",
        "GHZ: G takes values +N/2 and −N/2 with equal weight, variance N²/4, so H = N². NumPy: 4, 16, 64.",
        "Error per repetition: 1/√H, so for N = 8, 0.354 (product) versus 0.125 (GHZ).",
        "The ratio is √N = 2.83, the full Heisenberg advantage.",
      ],
      result: "Entanglement turns H ∝ N into H ∝ N². QuantumAtlas calculation.",
    },
    {
      title: "A NOON state with lossy arms",
      setup: "Simplified QuantumAtlas model. Each photon survives with probability η. A NOON state gives Fisher information N² only if all N photons survive (probability η^N), otherwise nothing; coherent light gives ηN. Compare for η = 0.9 and 0.99.",
      steps: [
        "η = 0.9: η^N N² is largest at N ≈ 2/(−ln 0.9) ≈ 19, where it is about 49.",
        "Coherent light with N = 19 gives 0.9 × 19 = 17. NOON wins by about 2.8 there.",
        "But at N = 35 and beyond, η^N N² drops below ηN: the NOON state becomes worse than coherent light.",
        "η = 0.99: the optimum moves to N ≈ 199, with Fisher information about 5,360. Better components push the useful N up, but there is always an optimum.",
      ],
      result: "Loss caps the useful size of a NOON state at roughly 2/(1 − η) photons. Illustrative QuantumAtlas model, not a full treatment.",
    },
    {
      title: "What √N is worth",
      setup: "QuantumAtlas calculation. Compare the number of repetitions needed to reach δφ = 10⁻³ rad.",
      steps: [
        "Standard quantum limit with N = 100 qubits per shot: δφ = 1/√(100ν), so ν = 10⁴.",
        "Heisenberg limit with N = 100 entangled qubits: δφ = 1/(100√ν), so ν = 100.",
        "A 100-fold saving in time, or equivalently a 10-fold smaller error for the same time.",
        "A simulation of 20,000 Ramsey shots with independent qubits at a working point φ = 0.3 gives errors of 0.347, 0.101 and 0.031 for N = 10, 100 and 1,000, following 1/√N as expected.",
      ],
      result: "The Heisenberg advantage is √N in precision, N in time. QuantumAtlas calculation and simulation.",
    },
  ],
  practice: [
    {
      q: "With N = 10,000 probes, how much better is the Heisenberg limit than the standard quantum limit?",
      a: "√10,000 = 100 times smaller error.",
    },
    {
      q: "What is the quantum Fisher information of a 5-qubit GHZ state for the generator Σ Z_i/2?",
      a: "N² = 25.",
    },
    {
      q: "Why is a NOON state that has lost one photon useless for phase sensing?",
      a: "It becomes a mixture of |N−1,0⟩ and |0,N−1⟩ with no coherence between them, so no phase information remains.",
    },
    {
      q: "Can you reach 1/N scaling without entanglement?",
      a: "Yes, by passing a single probe through the process N times (a sequential, multi-round protocol), at the cost of N times more running time.",
    },
    {
      q: "Does entangling the measurement improve the scaling?",
      a: "No. Giovannetti, Lloyd and Maccone show entanglement at the measurement stage gives no improvement; only entangled preparation does.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    { label: "Dictionary: Ramsey interferometry", href: "/dictionary/ramsey-interferometry" },
  ],
  sources: [
    {
      label: "Giovannetti, Lloyd and Maccone, Quantum metrology, arXiv:quant-ph/0509179",
      note: "arXiv abstract page and PDF opened 9 December 2026. 1/√N vs 1/N, optimality proof, CC/CQ/QC/QQ strategies, multi-round protocols, entangled measurement not needed.",
      href: "https://arxiv.org/abs/quant-ph/0509179",
    },
    {
      label: "Giovannetti, Lloyd and Maccone, Advances in quantum metrology, arXiv:1102.2318",
      note: "arXiv abstract page and PDF opened 9 December 2026. Mach–Zehnder Hamiltonian, NOON-state bound, post-selected experiments, squeezed-plus-coherent approximation, loss results.",
      href: "https://arxiv.org/abs/1102.2318",
    },
    {
      label: "Paris, Quantum estimation for quantum technology, arXiv:0804.2981",
      note: "arXiv abstract page and PDF opened 9 December 2026. Quantum Cramér–Rao bound and H = 4⟨ΔG²⟩ for pure states.",
      href: "https://arxiv.org/abs/0804.2981",
    },
    {
      label: "LIGO Scientific Collaboration, A gravitational wave observatory operating beyond the quantum shot-noise limit, arXiv:1109.2295",
      note: "arXiv abstract page and PDF opened 9 December 2026. Up to 3.5 dB noise reduction with squeezed light in GEO 600.",
      href: "https://arxiv.org/abs/1109.2295",
    },
    {
      label: "QuantumAtlas calculation",
      note: "GHZ and product-state Fisher information, lossy NOON model, repetition counts and the Ramsey SQL simulation, computed with NumPy on 9 December 2026.",
    },
  ],
};
