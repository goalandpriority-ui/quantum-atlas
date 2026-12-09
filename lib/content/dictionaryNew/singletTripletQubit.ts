import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const singletTripletQubit: DictionaryTerm = {
  slug: "singlet-triplet-qubit",
  term: "Singlet-Triplet Qubit",
  shortDefinition: "A qubit encoded in the joint spin state of two electrons in a double quantum dot: the singlet S and the m = 0 triplet T₀. It can be controlled with fast voltage pulses alone, using the exchange interaction for one rotation axis and a magnetic-field difference between the two dots for the other.",
  category: "Hardware & Errors",
  definition: "A single electron spin needs an oscillating magnetic or electric field to rotate it, which is hard to deliver to one nanoscale dot without disturbing its neighbours. The singlet-triplet (S-T₀) qubit sidesteps this by using two electrons, one in each of two neighbouring dots, and storing information in how their spins are combined. The singlet has total spin zero; the T₀ triplet has total spin one but zero projection along the field. Both have zero net magnetic moment along the field, so a uniform change in magnetic field shifts them equally and does not affect the qubit. Two controls rotate it. Bringing the electrons closer by changing gate voltages switches on the exchange energy J, which splits S from T₀ and rotates the qubit about one axis. A difference in magnetic field between the two dots, from nuclear spins, a micromagnet or a difference in g-factor, mixes S and T₀ and rotates it about a perpendicular axis. Readout uses Pauli spin blockade: a singlet can move both electrons into one dot, a triplet cannot, and a nearby charge sensor tells the two apart. The qubit was first demonstrated in GaAs by Petta et al. in 2005 and has since been studied in GaAs and silicon.",
  technicalDefinition: "Burkard et al. (2023) write the encoded Hamiltonian as H_ST₀ = J₁₂ σ_z/2 + μ_B Δ(g*B_z) σ_x/2, where J₁₂ is the exchange coupling, tuned by gate voltages, and Δ(g*B_z) is the effective difference in the magnetic field (times g-factor) between the two dots along the applied field. The qubit lives in a decoherence-free subspace with respect to global magnetic fields, because both basis states have m = 0, but it remains sensitive to local field differences. With J and the gradient both on, Foletti et al. give the rotation frequency f = √(J² + (gμ_BΔB_nuc)²)/h. Under quasi-static field noise, Burkard et al. note that the S-T₀ free-induction decay gives T₂* = 1/σ_b, a factor √2 shorter than for a single spin (√2/σ_b), because the noise from the two dots adds. Polarised triplets T± are leakage states.",
  analogy: "Two dancers holding hands can spin as a pair in two styles: facing each other or back to back. The audience, looking at the total, sees no net turn either way, so a gust of wind pushing both equally changes nothing. Bringing them closer (exchange) changes which style is favoured; a breeze that blows on one dancer more than the other (field gradient) tips them from one style into the other.",
  useCases: [
    "All-electrical spin qubits driven by baseband voltage pulses",
    "Studying nuclear-spin baths and charge noise in semiconductor devices",
    "Two-qubit gates through capacitive coupling of neighbouring S-T₀ qubits",
    "Spin-to-charge conversion and single-shot readout by Pauli spin blockade",
  ],
  relatedTerms: [
    { slug: "quantum-dot", term: "Quantum Dot" },
    { slug: "spin-qubit", term: "Spin Qubit" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
  ],
  misconceptions: [
    "Being in a decoherence-free subspace does not make the qubit immune to magnetic noise. It is protected from uniform fields only; differences between the two dots still dephase it (Burkard et al.).",
    "The field gradient is not optional. Without it the qubit can only rotate about one axis; Foletti et al. built a gradient of more than 200 mT from nuclear polarisation to get universal control.",
    "Exchange is not a fixed coupling. It is tuned over many orders of magnitude by gate voltages, which is both its strength and why charge noise matters.",
    "An S-T₀ qubit is not two independent qubits. Two electrons encode one qubit; the polarised triplets are leakage states outside it.",
  ],
  comparison: [
    "Single-spin (Loss–DiVincenzo) qubit: one electron per qubit, needs ac driving; S-T₀ uses two electrons and baseband pulses.",
    "Exchange-only qubit: three electrons, universal control with exchange alone (Burkard et al.).",
    "ST± qubit: uses S and the polarised triplet T₊ (GaAs) or T₋ (Si); splitting E_Z − J (Burkard et al.).",
    "Flip-flop qubit: basis |↑↓⟩, |↓↑⟩; effectively an S-T₀ qubit rotated about the y-axis, natural when the field gradient dominates (Burkard et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Hamiltonian (Burkard et al.)", value: "H = J σ_z/2 + μ_B Δ(g*B_z) σ_x/2" },
    { label: "Rotation frequency (Foletti et al.)", value: "f = √(J² + (gμ_BΔB)²)/h" },
    { label: "Gradient by nuclear polarisation", value: "> 200 mT (“several hundred mT”) in GaAs (Foletti et al. 2009)" },
    { label: "GaAs coherence", value: "T₂ ~ 1 µs for the S-T₀ qubit (Petta et al. 2005, as reviewed by Burkard et al.)" },
    { label: "Fidelities (Burkard et al.)", value: "Single-qubit RB > 99.5% in GaAs; Bell state ~70% (capacitive coupling); ~90% entangling gate for resonantly driven S-T₀" },
  ],
  article: [
    {
      h: "Encoding a qubit in two spins",
      p: [
        "Two spin-½ electrons have four spin states: the singlet S, with total spin 0, and three triplets T₊, T₀ and T₋, with total spin 1 and projections +1, 0 and −1. Burkard et al. describe the S-T₀ qubit as the simplest extension of the single-spin qubit, built from two electrons in a double dot and the singlet-triplet splitting that exchange provides. Only S and T₀ are used; T₊ and T₋ are leakage states.",
        "Both S and T₀ have m = 0, so a uniform field couples to them identically. That is why Burkard et al. describe the qubit as living in a decoherence-free subspace with respect to global magnetic fields. What remains is sensitivity to field differences between the dots, ΔB_z, which may come from quasi-static nuclear fields, g-factor variations or micromagnets.",
      ],
      formula: ["H_ST₀ = J σ_z/2 + μ_B Δ(g*B_z) σ_x/2", "f = √(J² + (g μ_B ΔB)²) / h", "T₂*(S-T₀) = 1/σ_b vs √2/σ_b for one spin (quasi-static noise)"],
    },
    {
      h: "Control with voltage pulses",
      p: [
        "The exchange J depends on how strongly the two electrons' wave functions overlap. Foletti et al. describe the control parameter as the detuning ε: at large positive ε both electrons sit in one dot, the (0,2) state; at large negative ε one sits in each dot, (1,1). Pulsing ε changes J quickly, rotating the qubit about z. Burkard et al. note that this gives full electrical control with baseband voltage pulses, without microwaves.",
        "Rotations about x need ΔB. In GaAs, Foletti et al. polarised the gallium and arsenic nuclei differently in the two dots by repeatedly cycling the electrons through a point where S and T₊ mix. This built a nuclear field gradient of more than 200 mT, well above its random fluctuations, and gave full two-axis control with nanosecond operation times, confirmed by state tomography. Their abstract describes the result as universal control of the two-electron logical qubit.",
      ],
    },
    {
      h: "Readout by Pauli spin blockade",
      p: [
        "To read the qubit, the electrons are pushed towards the (0,2) configuration. A singlet can enter it, because the two electrons can share the lowest orbital with opposite spins. A triplet cannot, because the Pauli principle forbids two parallel spins in the same orbital, so it stays in (1,1). A nearby charge sensor distinguishes the two charge configurations. Burkard et al. describe this spin-to-charge conversion as straightforward, rapid and high-fidelity.",
      ],
    },
    {
      h: "Performance",
      p: [
        "Burkard et al. summarise the numbers. In GaAs, T₂ is about 1 µs for the S-T₀ qubit (Petta et al., 2005). Single-qubit gate fidelities exceed 99.5% by randomised benchmarking, using stabilised hyperfine gradients, with the remaining errors attributed to charge noise. Resonantly driven S-T₀ qubits reach about 99%. Two-qubit operations, made by capacitive coupling of neighbouring qubits, have so far been assessed by tomography: about 70% Bell-state fidelity for conventional S-T₀ qubits, limited by charge noise, and about 90% entangling-gate fidelity for resonantly driven ones.",
      ],
      table: {
        head: ["Quantity", "Reported value", "Source (via Burkard et al.)"],
        rows: [
          ["T₂ (GaAs, S-T₀)", "~1 µs", "Petta et al. 2005"],
          ["Single-qubit RB, GaAs", "> 99.5%", "Cerfontaine et al. 2020"],
          ["Single-qubit RB, resonant S-T₀", "~99%", "Nichol et al. 2017"],
          ["Bell state (capacitive)", "~70%", "Shulman et al. 2012"],
          ["Entangling gate, resonant", "~90%", "Nichol et al. 2017"],
        ],
        caption: "Values as summarised in Burkard et al., Rev. Mod. Phys. 95, 025003 (2023).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Rotation speed from a 200 mT nuclear gradient",
      setup: "With J = 0 and |g| = 0.44 for GaAs, the x-rotation frequency is |g|μ_BΔB/h. Compute it for ΔB = 1, 10, 100 and 200 mT.",
      steps: [
        "|g|μ_B/h = 0.44 × 13.996 GHz/T = 6.16 GHz/T.",
        "1 mT: 6.2 MHz (period 162 ns).",
        "10 mT: 62 MHz (16 ns).",
        "100 mT: 616 MHz (1.6 ns).",
        "200 mT: 1.23 GHz (0.81 ns).",
      ],
      result: "A 200 mT gradient gives sub-nanosecond rotations, consistent with Foletti et al.'s 'nanosecond operation times'. QuantumAtlas arithmetic.",
    },
    {
      title: "Tilting the rotation axis with J",
      setup: "With ΔB fixed at 200 mT (1.23 GHz) and J/h = 0, 0.5 and 1.23 GHz, find the total frequency and the angle of the rotation axis from the z axis.",
      steps: [
        "J = 0: f = 1.23 GHz; axis along x (90°).",
        "J = 0.5 GHz: f = √(0.5² + 1.23²) = 1.33 GHz; axis at 68° from z.",
        "J = 1.23 GHz: f = 1.74 GHz; axis at 45°.",
      ],
      result: "Changing J with voltage steers the rotation axis anywhere between x and z, which is what makes two-axis control possible. QuantumAtlas arithmetic using Foletti et al.'s formula.",
    },
    {
      title: "The √2 penalty in T₂*",
      setup: "Burkard et al. give T₂* = √2/σ_b for a single spin and 1/σ_b for an S-T₀ qubit under the same quasi-static noise per dot. Compare.",
      steps: [
        "Ratio (S-T₀ / single spin) = 1/√2 = 0.707.",
        "Reason: the S-T₀ qubit responds to the difference of two independent fields, whose variance is twice that of one.",
      ],
      result: "Under equal uncorrelated noise, an S-T₀ qubit dephases about 30% faster than one spin, the price of immunity to uniform fields. QuantumAtlas arithmetic.",
    },
    {
      title: "Bell-state fidelity versus single-qubit fidelity",
      setup: "Compare a 99.5% single-qubit gate (error 0.5%) with a 70% Bell state (error 30%), both from Burkard et al.'s summary.",
      steps: [
        "Error ratio: 30 / 0.5 = 60.",
        "Two-qubit operations are the weakest link for S-T₀ qubits so far, which is why capacitive and resonator couplings are active research areas.",
      ],
      result: "The two-qubit error is sixty times the single-qubit error in these reported figures. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why is the S-T₀ qubit insensitive to a uniform magnetic field?", a: "Both basis states have m = 0, so a uniform field shifts them equally." },
    { q: "Which control rotates the qubit about z, and which about x?", a: "Exchange J rotates about z; the field difference ΔB between the dots rotates about x." },
    { q: "How does Pauli spin blockade distinguish S from T₀?", a: "A singlet can move into the (0,2) state, a triplet cannot; a charge sensor sees the difference." },
    { q: "With |g| = 0.44, what gradient gives a 100 MHz x-rotation?", a: "100 MHz / 6.16 GHz/T ≈ 16 mT." },
    { q: "Name two leakage states of the S-T₀ qubit.", a: "The polarised triplets T₊ and T₋." },
  ],
  tryIt: [
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Guide: exchange and the swap gate", href: "/spin-qubit-lab/exchange-interaction-and-the-swap-gate" },
    { label: "Guide: nuclear spins and dephasing", href: "/spin-qubit-lab/nuclear-spins-and-dephasing" },
  ],
  sources: [
    { label: "G. Burkard et al., “Semiconductor spin qubits”, Rev. Mod. Phys. 95, 025003 (2023)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the Hamiltonian, DFS argument, readout, T₂*, coherence and fidelity summary.", href: "https://arxiv.org/abs/2112.08863" },
    { label: "S. Foletti et al., “Universal quantum control of two-electron spin quantum bits using dynamic nuclear polarization”, Nature Physics 5, 903 (2009)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1009.5343" },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots”, Phys. Rev. A 57, 120 (1998)", note: "arXiv abstract page and PDF opened 9 December 2026. Background on exchange-based gates.", href: "https://arxiv.org/abs/cond-mat/9701055" },
    { label: "QuantumAtlas calculation", note: "Rotation frequencies, axis angles and T₂* ratios computed with NumPy on 9 December 2026." },
  ],
};
