import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const entanglementWitness: DictionaryTerm = {
  slug: "entanglement-witness",
  term: "Entanglement Witness",
  shortDefinition: "An observable W whose expectation value is non-negative for every unentangled state, so a measured ⟨W⟩ < 0 proves entanglement; witnesses detect entanglement from a few measurements instead of full tomography.",
  category: "Core Principles",
  definition: "An entanglement witness is a measurement recipe that answers one question: is this state entangled? It is built so that every separable (unentangled) state gives a result of zero or more. If an experiment measures a negative value, the state must be entangled. Witnesses are popular because they are cheap. Proving entanglement of two qubits by full tomography needs measurements in nine basis combinations and a reconstruction; a fidelity witness for a Bell state needs only three. For many qubits the saving is enormous, and witnesses are how most experiments claim genuine multi-qubit entanglement. The price is that each witness only detects some entangled states: a negative value proves entanglement, but a positive one proves nothing.",
  technicalDefinition: "A Hermitian operator W on H_A ⊗ H_B is an entanglement witness if Tr(Wσ) ≥ 0 for every separable σ and Tr(Wρ) < 0 for at least one entangled ρ. By the Hahn–Banach separation theorem, every entangled state is detected by some witness. A common construction is the fidelity witness W = α I − |ψ⟩⟨ψ|, with α the largest squared overlap of |ψ⟩ with any product state (α = ½ for a two-qubit Bell state; α = λ_max², the largest squared Schmidt coefficient, in general). For multipartite genuine entanglement, α is the maximal overlap with biseparable states, ½ for GHZ states. Witnesses can be decomposed into local Pauli measurements, W = Σ c_P P, and estimated from those expectation values. A witness is optimal if no other witness detects a strictly larger set of states.",
  analogy: "A witness is like a smoke detector rather than a full chemical analysis of the air. It is tuned to one kind of signal. If it goes off, there is definitely smoke. If it stays quiet, there might still be a fire it is not designed to notice.",
  useCases: [
    "Certifying entanglement in experiments with few measurement settings",
    "Proving genuine multipartite entanglement of GHZ, cluster and W states",
    "Checking entanglement distribution in quantum networks",
    "Monitoring entangling-gate quality without full tomography",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "quantum-state-fidelity", term: "Quantum State Fidelity" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
    { slug: "concurrence", term: "Concurrence" },
  ],
  misconceptions: [
    "A positive witness value does not prove the state is unentangled. Each witness detects only part of the set of entangled states.",
    "A witness is not a Bell inequality. Witness tests assume the measurements are what they claim to be; Bell tests do not, which is why they are harder to pass.",
    "Fidelity above 50% is not a universal entanglement test. It certifies entanglement for a two-qubit Bell-state target; for other targets the threshold is the largest overlap with a separable state, which can be higher.",
  ],
  comparison: [
    "Witness versus tomography: tomography reconstructs the whole state and can then compute any entanglement measure, at a cost that grows exponentially with qubit number; a witness answers one yes/no question with far fewer settings.",
    "Witness versus entanglement measure: a measure such as concurrence gives an amount of entanglement; a witness gives only a certificate, although witness values can also give lower bounds on some measures.",
    "Witness versus Bell test: both are linear in the state, but a Bell test makes no assumptions about the devices, so it detects fewer states and needs stronger correlations.",
    "Witness versus PPT criterion: the positive-partial-transpose test needs the full density matrix and decides entanglement exactly for two qubits; a witness can be measured directly but decides it only for the states it is designed for.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Defining property", value: "Tr(Wσ) ≥ 0 for all separable σ" },
    { label: "Bell-state fidelity witness", value: "W = ½I − |Φ⁺⟩⟨Φ⁺|" },
    { label: "GHZ genuine-entanglement threshold", value: "Fidelity > ½" },
    { label: "Settings for a Bell witness", value: "3 (XX, YY, ZZ) versus 9 for tomography" },
  ],
  article: [
    {
      h: "Why a witness exists for every entangled state",
      p: [
        "Separable states form a convex set: mixing two separable states always gives another separable state. Any state outside a convex set can be separated from it by a flat surface, a hyperplane. In the space of density matrices a hyperplane is described by a Hermitian operator W and the condition Tr(Wρ) = 0. Choosing W so that all separable states lie on the positive side and the target entangled state on the negative side gives a witness. This argument guarantees that witnesses exist; finding good ones for a particular experiment is a design problem.",
        "The fidelity witness is the most used. If |ψ⟩ is the target state and no separable state can overlap it by more than α, then any state with fidelity F > α must be entangled. For a two-qubit Bell state, α = ½; for an n-qubit GHZ state, the same threshold ½ separates genuinely multipartite entangled states from those that can be split into two groups.",
      ],
      formula: [
        "Tr(Wσ) ≥ 0  for all separable σ",
        "W = α I − |ψ⟩⟨ψ|,   α = max_{σ sep} ⟨ψ|σ|ψ⟩",
        "|Φ⁺⟩⟨Φ⁺| = (II + XX − YY + ZZ)/4",
        "⟨W⟩ = ½ − F = ¼(1 − ⟨XX⟩ + ⟨YY⟩ − ⟨ZZ⟩)",
      ],
    },
    {
      h: "Witnesses for many qubits",
      p: [
        "For an n-qubit GHZ state, fidelity can be estimated from the populations of |00…0⟩ and |11…1⟩ plus a set of parity measurements, about n + 1 settings in total, instead of 3ⁿ for tomography. Experiments that report “genuine n-qubit entanglement” in GHZ states on superconducting or trapped-ion processors usually do so by showing F > ½ with some number of standard deviations to spare. For graph and cluster states, witnesses built from the stabilizers need only two measurement settings, regardless of size (Tóth and Gühne, 2005).",
      ],
    },
    {
      h: "Witness cost versus tomography",
      table: {
        head: ["State", "Witness settings", "Tomography settings (3ⁿ)"],
        rows: [
          ["2-qubit Bell state", "3", "9"],
          ["5-qubit GHZ", "about 6", "243"],
          ["10-qubit GHZ", "about 11", "59,049"],
          ["n-qubit linear cluster", "2", "3ⁿ"],
        ],
        caption: "GHZ counts follow the population-plus-parity method; cluster-state count from the two-setting stabilizer witnesses of Tóth and Gühne.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A Bell-state witness from three measurements",
      setup: "An experiment targeting |Φ⁺⟩ measures ⟨XX⟩ = 0.85, ⟨YY⟩ = −0.82 and ⟨ZZ⟩ = 0.90.",
      steps: [
        "Fidelity: F = (1 + ⟨XX⟩ − ⟨YY⟩ + ⟨ZZ⟩)/4 = (1 + 0.85 + 0.82 + 0.90)/4 = 0.8925",
        "Witness value: ⟨W⟩ = ½ − 0.8925 = −0.3925",
        "Negative, so the state is entangled",
      ],
      result: "Three settings were enough to certify entanglement, with a large margin. The identity |Φ⁺⟩⟨Φ⁺| = (II + XX − YY + ZZ)/4 is checked numerically.",
    },
    {
      title: "From a fidelity of 62%",
      setup: "A noisy Bell-pair source has measured fidelity F = 0.62 with |Φ⁺⟩. If the noise is white (Werner state), how entangled is it?",
      steps: [
        "Witness: ⟨W⟩ = 0.5 − 0.62 = −0.12, so the state is entangled",
        "For a Werner state, F = (1 + 3p)/4, so p = (4 × 0.62 − 1)/3 = 0.493",
        "Concurrence of that Werner state: (3p − 1)/2 = 0.24",
      ],
      result: "The witness proves entanglement. Adding an assumption about the noise model turns the same number into a quantitative estimate, but the yes/no answer needs no such assumption.",
    },
    {
      title: "A witness that misses an entangled state",
      setup: "Apply the Φ⁺ witness to ρ = 0.8|Ψ⁻⟩⟨Ψ⁻| + 0.2 I/4, a noisy singlet.",
      steps: [
        "Fidelity with Φ⁺: 0.8 × 0 + 0.2 × ¼ = 0.05",
        "⟨W⟩ = 0.5 − 0.05 = +0.45, so the witness says nothing",
        "Yet the concurrence of ρ is 0.7: the state is strongly entangled",
        "The witness W′ = ½I − |Ψ⁻⟩⟨Ψ⁻| gives 0.5 − (0.8 + 0.05) = −0.35 and detects it",
      ],
      result: "Witnesses are targeted: a single local rotation of the state can hide it from a fixed witness. Experiments choose witnesses matched to the state they intend to prepare.",
    },
    {
      "title": "Why a witness is cheaper than tomography",
      "setup": "Compare the number of measurement settings needed to certify entanglement with a fidelity witness and with full state tomography, for 2 and 10 qubits.",
      "steps": [
        "Two qubits: the Φ⁺ witness needs XX, YY and ZZ, so 3 settings; full tomography needs 3² = 9 Pauli settings",
        "Ten-qubit GHZ state: a fidelity witness can be built from n + 1 = 11 settings (Z on all qubits plus n rotated product settings)",
        "Full tomography of 10 qubits needs 3¹⁰ = 59,049 settings"
      ],
      "result": "The witness answers one yes/no question, so it scales gently; tomography reconstructs the whole state and scales exponentially. This is why multi-qubit entanglement claims in experiments are usually backed by witnesses, not full reconstructions."
    },
  ],
  practice: [
    { q: "A Bell-state experiment reports F = 0.48. Is entanglement proven?", a: "No. A fidelity witness needs F > 0.5." },
    { q: "What sign of ⟨W⟩ proves entanglement?", a: "Negative." },
    { q: "Write |Φ⁺⟩⟨Φ⁺| in Pauli terms.", a: "(II + XX − YY + ZZ)/4." },
    { q: "Fidelity threshold for genuine multipartite entanglement of a GHZ state?", a: "½." },
    { q: "Can every entangled state be detected by some witness?", a: "Yes, by the separation theorem, though not by one fixed witness." },
    {"q": "How many Pauli settings does full 2-qubit tomography need?", "a": "9."},
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Dictionary: quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "M. Horodecki, P. Horodecki and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions”, arXiv:quant-ph/9605038 (Physics Letters A, 1996)", note: "Opened 13 Dec 2026. Gives necessary and sufficient conditions for separability; for 2×2 and 2×3 systems a state is separable exactly when its partial transpose is positive.", href: "https://arxiv.org/abs/quant-ph/9605038" },
    { label: "B. M. Terhal, “Bell inequalities and the separability criterion”, arXiv:quant-ph/9911057 (DOI 10.1016/S0375-9601(00)00401-1)", note: "Opened 13 Dec 2026. Shows that a Bell-inequality violation can be written formally as a witness for entanglement, and compares the two criteria.", href: "https://arxiv.org/abs/quant-ph/9911057" },
    { label: "O. Gühne and G. Tóth, “Entanglement detection”, arXiv:0811.2803 (DOI 10.1016/j.physrep.2009.02.004)", note: "Opened 13 Dec 2026. Review of entanglement detection methods, with entanglement witnesses as the main focus, and of experiments that used them.", href: "https://arxiv.org/abs/0811.2803" },
    { label: "G. Tóth and O. Gühne, “Detecting genuine multipartite entanglement with two local measurements”, arXiv:quant-ph/0405165 (Physical Review Letters 94, 060501, 2005)", note: "Opened 13 Dec 2026. Stabilizer-based witnesses detect genuine multipartite entanglement in states close to GHZ, cluster and graph states with only two local measurement settings, independent of the number of qubits.", href: "https://arxiv.org/abs/quant-ph/0405165" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
