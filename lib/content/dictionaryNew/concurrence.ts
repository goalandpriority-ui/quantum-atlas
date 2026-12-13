import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const concurrence: DictionaryTerm = {
  slug: "concurrence",
  term: "Concurrence",
  shortDefinition: "A number from 0 to 1 that measures the entanglement of two qubits, including mixed states, via Wootters' formula; 0 means separable and 1 means maximally entangled. It also gives the entanglement of formation in closed form.",
  category: "Core Principles",
  definition: "Concurrence is the standard measure of how entangled two qubits are. It runs from 0 for an unentangled pair to 1 for a perfect Bell pair. Its main advantage is that it works for noisy, mixed states too, where most entanglement measures require a hard optimisation. For two qubits, Wootters found an explicit formula in 1998: take the density matrix, combine it with a spin-flipped copy of itself, and read the answer off four eigenvalues. Concurrence is used to report the quality of entangling gates and Bell-pair sources, to study how entanglement decays under noise, and as the building block of the CKW monogamy inequality.",
  technicalDefinition: "For a pure two-qubit state |ψ⟩ = a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩, C = |⟨ψ|σ_y⊗σ_y|ψ*⟩| = 2|ad − bc|, equal to 2λ₁λ₂ for Schmidt coefficients λ₁, λ₂. For a mixed state ρ, define ρ̃ = (σ_y⊗σ_y)ρ*(σ_y⊗σ_y) and let λ₁ ≥ λ₂ ≥ λ₃ ≥ λ₄ be the square roots of the eigenvalues of ρρ̃. Then C(ρ) = max(0, λ₁ − λ₂ − λ₃ − λ₄) (Wootters 1998). The entanglement of formation is E_F = h((1 + √(1 − C²))/2), with h the binary entropy. For the Werner family p|Φ⁺⟩⟨Φ⁺| + (1 − p)I/4, C = max(0, (3p − 1)/2). The tangle τ = C² enters the CKW monogamy inequality. Concurrence does not extend in closed form beyond two qubits.",
  analogy: "Concurrence is like a meter on a pair of linked pendulums that reads how much of their motion is genuinely shared rather than just happening to look alike. Pure coincidence, like two pendulums started at the same moment, scores zero; a perfect link scores one; and the meter still works when the room is shaking.",
  useCases: [
    "Reporting the entanglement of noisy Bell pairs and two-qubit gate outputs",
    "Studying entanglement decay and sudden death under noise",
    "Computing entanglement of formation in closed form",
    "Monogamy relations (CKW) in multi-qubit states",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "entanglement-entropy", term: "Entanglement Entropy" },
    { slug: "monogamy-of-entanglement", term: "Monogamy of Entanglement" },
    { slug: "schmidt-decomposition", term: "Schmidt Decomposition" },
    { slug: "entanglement-witness", term: "Entanglement Witness" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
  ],
  misconceptions: [
    "Concurrence is not linear in the state. Mixing two states can lower concurrence more than proportionally, and the formula has a max(0, …) that makes it vanish suddenly.",
    "Concurrence 0.5 does not mean “half a Bell pair”. The entanglement of formation for C = 0.5 is about 0.35 ebits, not 0.5.",
    "The Wootters formula is specific to two qubits. For a qubit–qutrit or larger systems there is no equivalent closed form.",
  ],
  comparison: [
    "Concurrence versus entanglement entropy: for pure states they determine each other; entropy is the more natural information measure, concurrence the more convenient algebraically. For mixed states only concurrence has a simple formula.",
    "Concurrence versus negativity: negativity, from the partial transpose, is even easier to compute and works in any dimension, but it is not as directly linked to entanglement of formation.",
    "Concurrence versus fidelity: fidelity with a Bell state measures closeness to one target; concurrence measures entanglement whatever its form. A state can have low fidelity with Φ⁺ and concurrence near 1.",
    "Concurrence versus a witness: a witness only certifies entanglement; concurrence quantifies it but needs the full density matrix.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Pure state", value: "C = 2|ad − bc|" },
    { label: "Mixed state", value: "C = max(0, λ₁ − λ₂ − λ₃ − λ₄)" },
    { label: "Werner family", value: "C = max(0, (3p − 1)/2)" },
    { label: "Entanglement of formation", value: "E_F = h((1 + √(1 − C²))/2)" },
  ],
  article: [
    {
      h: "Computing concurrence",
      p: [
        "For a pure state, concurrence is twice the absolute value of the determinant of the 2 × 2 amplitude matrix [[a, b], [c, d]]. A product state has amplitudes that factor, a = xu, b = xv, c = yu, d = yv, and then ad − bc = 0. Any deviation from a product structure shows up as a non-zero determinant. Local unitaries multiply the matrix by unitaries on each side, which changes the determinant only by a phase, so concurrence is unchanged by local operations, as an entanglement measure should be.",
        "For a mixed state the recipe is: flip the spin of both qubits and complex-conjugate, ρ̃ = (Y⊗Y)ρ*(Y⊗Y); compute the eigenvalues of ρρ̃; take their square roots in decreasing order; subtract the three smaller ones from the largest, and set negative results to zero. The steps are a few lines of NumPy and give an exact answer, which is why concurrence is the default measure in two-qubit experiments.",
      ],
      formula: [
        "pure:  C = 2|ad − bc| = 2λ₁λ₂",
        "ρ̃ = (σ_y ⊗ σ_y) ρ* (σ_y ⊗ σ_y)",
        "C(ρ) = max(0, √μ₁ − √μ₂ − √μ₃ − √μ₄),   μ_i eigenvalues of ρρ̃",
        "E_F = h((1 + √(1 − C²))/2)",
      ],
    },
    {
      h: "Entanglement under noise",
      p: [
        "Concurrence shows clearly how different noise processes affect entanglement. White noise mixed into a Bell pair lowers concurrence linearly and makes it vanish at mixing parameter p = 1/3, well before the state becomes fully mixed. Amplitude damping on one qubit of a Bell pair lowers concurrence as √(1 − γ), so entanglement survives for every γ < 1. Some combinations of local noise make concurrence reach zero at a finite time even though each qubit's coherence decays only exponentially. This “entanglement sudden death” is reviewed by Yu and Eberly, and Almeida and colleagues observed it in an all-optical experiment.",
      ],
    },
    {
      h: "Concurrence and entanglement of formation",
      table: {
        head: ["Concurrence C", "Entanglement of formation (ebits)", "Example"],
        rows: [
          ["0", "0", "Any separable state"],
          ["0.25", "0.12", "Werner state, p = 0.5"],
          ["0.7", "0.59", "Werner state, p = 0.8"],
          ["0.96", "0.94", "0.7|00⟩ + 0.1|01⟩ + 0.1|10⟩ + 0.7|11⟩"],
          ["1", "1", "Bell state"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "A state that hides its entanglement",
      setup: "Find the concurrence of |ψ⟩ = 0.7|00⟩ + 0.1|01⟩ + 0.1|10⟩ + 0.7|11⟩.",
      steps: [
        "Normalisation: 0.49 + 0.01 + 0.01 + 0.49 = 1",
        "ad − bc = 0.7 × 0.7 − 0.1 × 0.1 = 0.48",
        "C = 2 × 0.48 = 0.96 (the Wootters formula gives the same)",
        "E_F = 0.943 ebits",
      ],
      result: "Small cross terms barely dent the entanglement: this state is 96% of the way to a Bell pair by concurrence. Its fidelity with Φ⁺ is (0.7 + 0.7)²/2 = 0.98.",
    },
    {
      title: "Concurrence of a Werner state",
      setup: "ρ = 0.8|Φ⁺⟩⟨Φ⁺| + 0.2 I/4. Compute C with Wootters' recipe and compare with the closed form.",
      steps: [
        "Square roots of the eigenvalues of ρρ̃: 0.85, 0.05, 0.05, 0.05",
        "C = 0.85 − 0.05 − 0.05 − 0.05 = 0.70",
        "Closed form: (3 × 0.8 − 1)/2 = 0.70",
        "At p = 0.5: C = 0.25; at p = 0.3: C = 0",
      ],
      result: "The pair loses all entanglement at p = 1/3, while two-thirds of it is still the Bell state. That is why white noise is so damaging to entanglement distribution.",
    },
    {
      title: "Amplitude damping on one half of a Bell pair",
      setup: "Apply amplitude damping with γ = 0.1 to qubit B of |Φ⁺⟩. Find the concurrence and the fidelity with Φ⁺.",
      steps: [
        "Wootters formula on the output: C = 0.9487",
        "Closed form for this case: √(1 − γ) = √0.9 = 0.9487",
        "Fidelity with Φ⁺: 0.9493",
      ],
      result: "A 10% chance of decay costs only about 5% of the concurrence, and entanglement never drops to zero for γ < 1. Compare this with white noise, which removes it completely at a finite noise level.",
    },
    {
      "title": "Concurrence of a pure state",
      "setup": "For |ψ⟩ = √0.9|00⟩ + √0.1|11⟩, find C and the entanglement of formation.",
      "steps": [
        "For pure states C = 2|ad − bc| with |ψ⟩ = a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩",
        "C = 2 × √0.9 × √0.1 = 2 × 0.3 = 0.6",
        "x = (1 + √(1 − 0.36))/2 = 0.9; E_F = h(0.9) = 0.469 ebits",
        "This equals the entanglement entropy S(ρ_A) = h(0.9), as it must for a pure state"
      ],
      "result": "For pure states the Wootters formula is not needed: concurrence is twice the product of the Schmidt coefficients, and E_F reduces to the entanglement entropy."
    },
    {
      "title": "Concurrence and negativity side by side",
      "setup": "Compare concurrence with negativity N (the sum of the absolute values of negative eigenvalues of the partial transpose) for Werner states at p = 0.8 and p = 0.5.",
      "steps": [
        "p = 0.8: partial-transpose eigenvalues −0.35, 0.45, 0.45, 0.45, so N = 0.35; C = 0.70",
        "p = 0.5: eigenvalues −0.125, 0.375 ×3, so N = 0.125; C = 0.25",
        "For Werner states C = 2N exactly; logarithmic negativity log₂(1 + 2N) is 0.766 and 0.322"
      ],
      "result": "Both measures agree on which Werner states are entangled. They are not equal in general, but for two qubits both vanish on exactly the same states, the separable ones."
    },
  ],
  practice: [
    { q: "Concurrence of (|00⟩ + |11⟩)/√2?", a: "1." },
    { q: "Concurrence of |0⟩|+⟩?", a: "0." },
    { q: "Concurrence of the Werner state with p = 0.6?", a: "(1.8 − 1)/2 = 0.4." },
    { q: "Concurrence of cos θ|00⟩ + sin θ|11⟩?", a: "sin 2θ." },
    { q: "What is the tangle?", a: "τ = C², used in the CKW monogamy inequality." },
    {"q": "Concurrence of √0.9|00⟩ + √0.1|11⟩?", "a": "0.6."},
  ],
  tryIt: [
    { label: "Entanglement Measures Lab", href: "/entanglement-measures-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Lesson: entanglement", href: "/learn/entanglement" },
    { label: "Dictionary: entanglement", href: "/dictionary/entanglement" },
    { label: "Dictionary: Schmidt decomposition", href: "/dictionary/schmidt-decomposition" },
  ],
  sources: [
    { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits”, arXiv:quant-ph/9709029 (Physical Review Letters 80, 2245, 1998)", note: "Opened 11 Dec 2026. Defines the concurrence C(ψ) = |⟨ψ|ψ̃⟩| for pure states and C(ρ) = max{0, λ₁ − λ₂ − λ₃ − λ₄} for mixed states, from 0 for product states to 1 for the singlet. For a pure state it equals 2|ad − bc| (QuantumAtlas derivation, checked in NumPy).", href: "https://arxiv.org/abs/quant-ph/9709029" },
    { label: "T. Yu and J. H. Eberly, “Sudden death of entanglement”, arXiv:0910.1396 (Science, DOI 10.1126/science.1167343)", note: "Opened 13 Dec 2026. Review of early-stage disentanglement: environmental noise can destroy the entanglement of two qubits in finite time.", href: "https://arxiv.org/abs/0910.1396" },
    { label: "M. P. Almeida, F. de Melo, M. Hor-Meyll et al., “Experimental observation of environment-induced sudden death of entanglement”, arXiv:quant-ph/0701184 (2007)", note: "Opened 13 Dec 2026. An all-optical experiment shows that while each system decays only asymptotically, the entanglement between them can disappear suddenly.", href: "https://arxiv.org/abs/quant-ph/0701184" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
