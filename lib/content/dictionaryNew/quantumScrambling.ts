import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const quantumScrambling: DictionaryTerm = {
  slug: "quantum-scrambling",
  term: "Quantum Scrambling",
  shortDefinition: "The spreading of locally stored quantum information into correlations shared across a whole many-body system, so that it can no longer be read from any small part even though the evolution is unitary and nothing is lost. It is measured with out-of-time-order correlators (OTOCs), was used by Hayden and Preskill to argue that black holes can return information quickly, and has been tested on trapped-ion and superconducting processors.",
  category: "Core Principles",
  definition: "Landsman et al. define quantum scrambling as 'the dispersal of local information into many-body quantum entanglements and correlations distributed throughout the entire system'. Under unitary evolution no information is destroyed, yet after scrambling a measurement on one qubit, or a few, reveals essentially nothing about the initial state of any single qubit: the information is hidden in non-local degrees of freedom. The standard diagnostic is the out-of-time-order correlator C(t) = ⟨Ô†(t)M̂†Ô(t)M̂⟩, where Ô(t) = U†ÔU is a local 'butterfly' operator evolved in time. While Ô(t) still commutes with a distant operator M̂, C stays at 1; once Ô(t) has grown to overlap M̂, C decays toward 0. Hayden and Preskill used scrambling to argue that a black hole past its half-way point re-emits k qubits of thrown-in information after only slightly more than k qubits of Hawking radiation, if its dynamics mixes rapidly. Experiments followed: Landsman et al. built a 7-qubit ion-trap circuit that teleports a state only if a unitary scrambles, and Mi et al. at Google measured OTOCs on a 53-qubit processor to separate operator spreading from operator entanglement.",
  technicalDefinition: "OTOC (Mi et al., Eq. 1): C(t) = ⟨Ô†(t)M̂†Ô(t)M̂⟩ = 1 − ½⟨|[Ô(t), M̂]|²⟩ for Hermitian unitary Ô, M̂. Infinite-temperature version: F(t) = 2^{−N} Tr[Ô(t)M̂Ô(t)M̂]. Operator spreading: Ô(t) = Σ αᵢ(t)B̂ᵢ in the Pauli basis, with weight moving to operators of larger support; the front moves at the butterfly velocity. Operator entanglement: many basis operators with different phases contribute, so the circuit-to-circuit fluctuation δC also vanishes. Hayden–Preskill decoding: with s = k + c qubits of radiation collected, the failure probability is bounded by 2^{−c}; scrambling time estimated as O(r_S log(r_S/l_P)) for a black hole. Landsman et al.'s test: teleportation fidelity F_ψ = |⟨ϕ|ψ⟩|² is high only for scrambling unitaries; for a non-scrambling unitary it stays near 1/2, the value for guessing an unknown qubit state.",
  analogy: "A drop of ink in a glass of water. The ink is never destroyed, and in principle the molecules could be traced back, but after stirring you cannot find the drop by looking at any one spoonful. Scrambling is the quantum version, with the extra twist that the information ends up in correlations between spoonfuls rather than in any spoonful at all.",
  useCases: [
    "Diagnosing chaos and thermalisation in quantum many-body systems",
    "Benchmarking quantum processors with circuits that are hard to simulate classically",
    "Thought experiments about black-hole information (Hayden–Preskill decoding)",
    "Understanding why local measurements cannot recover information in deep random circuits",
  ],
  relatedTerms: [
    { slug: "eigenstate-thermalization", term: "Eigenstate Thermalization" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "random-circuit-sampling", term: "Random Circuit Sampling" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "decoherence", term: "Decoherence" },
    { slug: "time-crystal", term: "Time Crystal" },
  ],
  misconceptions: [
    "Scrambling is not information loss. The evolution is unitary and can be undone; the information is only spread out.",
    "A decaying OTOC does not prove scrambling. Landsman et al. stress that decoherence and errors also make OTOCs decay, which is why they used a teleportation test that fails without true scrambling.",
    "Scrambling is not the same as decoherence. Decoherence leaks information into an environment; scrambling hides it inside the system.",
    "Not every interacting system scrambles quickly. Landsman et al. note that some disordered systems spread information only logarithmically slowly.",
  ],
  comparison: [
    "Scrambling vs decoherence: both make local information inaccessible, but scrambling is reversible by applying U†, while decoherence requires access to the environment.",
    "OTOC vs ordinary correlator: an ordinary two-time correlator ⟨Ô(t)M̂⟩ decays from many causes; the OTOC specifically tracks how Ô(t) fails to commute with M̂.",
    "Operator spreading vs operator entanglement: Mi et al. separate the growth of an operator's support (seen in the average OTOC) from its spread over many Pauli strings with random phases (seen in the fluctuations δC).",
    "Scrambling vs thermalisation: thermalisation concerns local observables approaching equilibrium values; scrambling concerns where quantum information goes. Chaotic systems usually do both.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "OTOC", value: "C(t) = ⟨Ô†(t)M̂†Ô(t)M̂⟩ = 1 − ½⟨|[Ô(t), M̂]|²⟩" },
    { label: "Hayden–Preskill", value: "k qubits recovered from k + c radiated qubits with failure ≤ 2^−c" },
    { label: "Landsman et al. 2018", value: "7-qubit ion-trap circuit, teleportation fidelity typically ≈ 80%" },
    { label: "Mi et al. 2021", value: "OTOCs on a 53-qubit superconducting processor" },
    { label: "Non-scrambling baseline", value: "Teleportation fidelity ≈ 50% (guessing an unknown qubit)" },
  ],
  article: [
    {
      h: "Watching an operator spread: a simulated light cone",
      p: [
        "We simulated scrambling in a chain of 8 qubits driven by a brickwork circuit: each layer applies Haar-random two-qubit unitaries to pairs (0,1), (2,3), … and the next layer to (1,2), (3,4), …. We put the butterfly operator Ô = Z on qubit 0 and computed the infinite-temperature OTOC F = 2^{−8} Tr[Ô(t)X_jÔ(t)X_j] against X on every qubit j, averaged over 10 random circuits.",
        "Before any gates, F = 1 for every j ≠ 0 (Z₀ and X_j commute) and F = −1 for j = 0 (they anticommute). As layers are added, a light cone appears. After 3 layers, qubits 2 and 3 have F ≈ 0.28–0.30 while qubits 4–7 still have exactly 1. After 5 layers, qubits 4 and 5 have F ≈ 0.58; after 7 layers, qubits 6 and 7 have F ≈ 0.67. Behind the front F decays toward 0: by layer 10, qubits 0–3 are within 0.03 of zero.",
        "The front advances about one qubit per layer here, the maximum allowed by the brickwork geometry. Mi et al. report that in their 2D experiments the spreading velocity, called the butterfly velocity, is typically slower than this maximum.",
      ],
      table: {
        head: ["Layers", "Qubit 1", "Qubit 3", "Qubit 5", "Qubit 7"],
        rows: [
          ["0", "1.00", "1.00", "1.00", "1.00"],
          ["2", "0.02", "1.00", "1.00", "1.00"],
          ["4", "−0.07", "0.30", "1.00", "1.00"],
          ["6", "0.07", "0.16", "0.58", "1.00"],
          ["8", "0.01", "0.08", "0.33", "0.68"],
          ["10", "0.01", "0.03", "0.18", "0.41"],
        ],
        caption: "QuantumAtlas NumPy simulation of F = 2^−N Tr[Z₀(t) X_j Z₀(t) X_j], N = 8, Haar-random brickwork, average of 10 circuits, 10 December 2026. Simulation, not hardware.",
      },
    },
    {
      h: "Hayden and Preskill: black holes as mirrors",
      p: [
        "Hayden and Preskill asked how quickly information thrown into a black hole could come out in Hawking radiation, assuming the black hole's internal dynamics is unitary and mixes rapidly. Their answer depends on age. If more than half the black hole's initial entropy has already been radiated, then its interior is nearly maximally entangled with the earlier radiation, and k qubits of new information are revealed after only a few more than k qubits are emitted.",
        "The quantitative statement is simple. If the decoder collects s = k + c qubits of radiation, the probability of failure is bounded by 2^{−c}. Ten extra qubits give a failure probability below 2^{−10} ≈ 0.001; twenty give below 10^{−6}. Information thrown in before the half-way point stays hidden until then and emerges quickly afterwards.",
        "The argument rests on scrambling: typical local quantum circuits are efficient encoders for quantum error-correcting codes, so a rapidly mixing black hole spreads the new qubits over all its degrees of freedom. They estimated the mixing time as of order r_S log(r_S/l_P) in Schwarzschild time, calling the dynamical assumptions speculative.",
      ],
      formula: [
        "P_fail ≤ 2^{−c},  s = k + c radiated qubits",
        "t_scramble ~ r_S log(r_S / l_P)",
      ],
    },
    {
      h: "Experiments that verify scrambling",
      p: [
        "Landsman et al. (2018) faced the central problem with OTOCs: errors also make them decay. Their solution, building on a proposal by Yoshida and co-authors, was a 7-qubit circuit on a trapped-ion computer in which a quantum state is teleported only if a 3-qubit unitary truly scrambles. Their single-qubit gates had typical fidelity 99.0% and two-qubit gates 98.5%. For maximally scrambling unitaries the teleportation fidelity was typically about 80%, and 70–80% for every choice of which pair of qubits was measured, showing the information had spread over all three. A non-scrambling identity circuit with deliberate errors made the OTOC decay but left the fidelity near 50%, exactly the guessing value. From the data they bounded the OTOC of the maximally scrambling unitary at about 0.47.",
        "Mi et al. (2021) measured OTOCs on 53 superconducting qubits with random circuits built from iSWAP-type gates. They separated two ingredients: operator spreading, which drives the average OTOC down, and operator entanglement, which also makes circuit-to-circuit fluctuations vanish. They noted that operator spreading can be predicted efficiently by a classical model, while operator entanglement is what makes the circuits hard to simulate.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Hayden–Preskill decoding budget",
      setup: "Alice throws k = 5 qubits into an old black hole. Bob wants failure probability below 10⁻⁶. How many radiated qubits does he need?",
      steps: [
        "Need 2^{−c} ≤ 10⁻⁶, so c ≥ 6 / log₁₀2 = 19.9; take c = 20.",
        "s = k + c = 5 + 20 = 25 qubits.",
        "Only 20 qubits more than the message itself.",
      ],
      result: "25 qubits of Hawking radiation suffice, under the paper's assumptions of unitary, rapidly mixing dynamics.",
    },
    {
      title: "OTOC values for commuting and anticommuting Paulis",
      setup: "Compute F = 2^{−N} Tr[ÔM̂ÔM̂] at t = 0 for Ô = Z₀ and M̂ = X₀, then M̂ = X₃.",
      steps: [
        "Z₀X₀ = −X₀Z₀, so Z₀X₀Z₀X₀ = −Z₀Z₀X₀X₀ = −I; F = −1.",
        "Z₀X₃ = X₃Z₀, so Z₀X₃Z₀X₃ = I; F = +1.",
        "Scrambling drives both toward 0 as Ô(t) becomes a random mixture of Pauli strings.",
      ],
      result: "F = −1 for the overlapping pair and +1 for the distant pair at t = 0, matching the first row of our simulation.",
    },
    {
      title: "Teleportation fidelity as a scrambling test",
      setup: "Landsman et al. measured fidelities of about 0.8 for scrambling unitaries and about 0.5 for a non-scrambling one. What do these mean?",
      steps: [
        "Guessing an unknown qubit state at random gives average fidelity 1/2.",
        "0.5 therefore means no information about the input reached the output qubit.",
        "0.8 is well above guessing, so information was transferred, which requires scrambling in this protocol; the shortfall from 1 reflects gate errors.",
      ],
      result: "Fidelity above 1/2 certifies scrambling in their protocol, whereas a decaying OTOC alone could have been caused by errors.",
    },
  ],
  practice: [
    { q: "Is information destroyed by scrambling?", a: "No. The evolution is unitary; the information is spread into non-local correlations and could be recovered by reversing U." },
    { q: "What is the OTOC of two distant commuting Pauli operators before any evolution?", a: "1." },
    { q: "Why is an OTOC decay alone not proof of scrambling?", a: "Decoherence and control errors also make OTOCs decay." },
    { q: "In Hayden–Preskill, what failure probability comes from collecting k + c qubits?", a: "At most 2^{−c}." },
    { q: "How many qubits did Mi et al.'s processor have?", a: "53 superconducting qubits." },
  ],
  tryIt: [
    { label: "Eigenstate thermalization", href: "/dictionary/eigenstate-thermalization" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Random circuit sampling", href: "/dictionary/random-circuit-sampling" },
  ],
  sources: [
    {
      label: "Hayden and Preskill, Black holes as mirrors: quantum information in random subsystems, arXiv:0708.4025",
      note: "arXiv abstract page and PDF opened 10 December 2026. Half-way point, k + c qubits with failure ≤ 2^−c, mixing time r_S log(r_S/l_P), local circuits as code encoders.",
      href: "https://arxiv.org/abs/0708.4025",
    },
    {
      label: "Landsman et al., Verified Quantum Information Scrambling, arXiv:1806.02807",
      note: "arXiv abstract page and PDF opened 10 December 2026. Definition of scrambling, 7-qubit ion-trap circuit, gate fidelities, teleportation fidelity ≈ 80% (70–80%), 50% baseline, OTOC bound ≈ 0.47, logarithmic spreading in disordered systems.",
      href: "https://arxiv.org/abs/1806.02807",
    },
    {
      label: "Mi et al., Information Scrambling in Computationally Complex Quantum Circuits, arXiv:2101.08870",
      note: "arXiv abstract page and PDF opened 10 December 2026. OTOC definition (Eq. 1), 53-qubit processor, operator spreading vs operator entanglement, butterfly velocity.",
      href: "https://arxiv.org/abs/2101.08870",
    },
    {
      label: "QuantumAtlas calculation",
      note: "8-qubit Haar-random brickwork OTOC light cone (10 circuits) and Hayden–Preskill arithmetic, computed with NumPy on 10 December 2026. Simulation, not hardware.",
    },
  ],
};
