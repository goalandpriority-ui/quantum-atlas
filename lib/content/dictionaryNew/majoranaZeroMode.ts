import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const majoranaZeroMode: DictionaryTerm = {
  slug: "majorana-zero-mode",
  term: "Majorana Zero Mode",
  shortDefinition: "A zero-energy excitation, bound to the end of a topological superconductor or to a defect in one, that behaves like half of an ordinary fermion. Pairs of well-separated Majorana zero modes can store a qubit non-locally, which is the basis of proposals for topologically protected qubits.",
  category: "Hardware & Errors",
  definition: "Any ordinary fermion mode, such as an electron state that can be empty or filled, can be rewritten mathematically as two 'Majorana' operators, each of which is its own antiparticle. In most materials the two halves are tied together and this rewriting is just bookkeeping. Kitaev showed that in certain one-dimensional superconducting wires the halves come apart: one Majorana mode sits at each end of the wire, at zero energy, while the bulk of the wire has an energy gap. Together the two end modes form one fermion mode that can be empty or filled, so the wire has two ground states with different fermion parity. Because the information is shared between two distant ends, a local disturbance at one end cannot read or change it, which is why such modes were proposed as naturally protected qubits. Nayak et al. describe the simplest relevant non-Abelian theory, SU(2)₂, in terms of an underlying Majorana fermion structure: exchanging (braiding) such quasiparticles changes the state within the degenerate ground space in a way that depends only on the order of the exchanges. The leading proposal to make them combines a semiconductor nanowire with strong spin-orbit coupling, a superconductor and a magnetic field. Mourik et al. (2012) reported zero-bias conductance peaks consistent with Majorana modes in such wires, an observation that started an intense and still-debated experimental effort.",
  technicalDefinition: "Kitaev writes Majorana operators as c₂ⱼ₋₁ = aⱼ + aⱼ† and c₂ⱼ = (aⱼ − aⱼ†)/i, so each fermion mode aⱼ splits into two Hermitian operators. In his 1D chain model with hopping w, chemical potential µ and p-wave pairing Δ, a topological phase leaves one unpaired Majorana operator at each end; a finite wire of length L has two ground states of opposite fermion parity split by an energy proportional to exp(−L/l₀). In the nanowire proposal described by Mourik et al., the topological phase requires E_Z > √(Δ² + µ²), with E_Z = gμ_BB/2 the Zeeman energy, Δ the induced superconducting gap and µ the chemical potential. Nayak et al. (2008) note that 2n such quasiparticles span a 2ⁿ⁻¹-dimensional space for a fixed total topological charge, and that for Ising-type anyons, which include Majorana zero modes, braiding alone is not sufficient for universal quantum computation.",
  analogy: "Tear a banknote in half and give the halves to two people in different cities. Neither half on its own tells you the serial number, and damaging one corner of one half does not change the note's value. Only bringing the halves together reveals it. A pair of Majorana modes stores one bit of fermion parity in this split way.",
  useCases: [
    "Proposed topologically protected qubits based on fermion parity",
    "Studying topological superconductivity in hybrid nanowire devices",
    "Testing non-Abelian exchange statistics",
    "Measurement-based schemes using joint parity measurements of Majorana modes",
  ],
  relatedTerms: [
    { slug: "topological-qubit", term: "Topological Qubit" },
    { slug: "quantum-dot", term: "Quantum Dot" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "quasiparticle-poisoning", term: "Quasiparticle Poisoning" },
  ],
  misconceptions: [
    "A zero-bias conductance peak alone does not prove a Majorana mode. Mourik et al. themselves examined alternative explanations and tested that the peak vanished when required ingredients were removed.",
    "Majorana modes are not 'particles' that move freely. They are bound excitations at the ends of a wire or at defects.",
    "Topological protection is not unlimited. The splitting between parity states falls as exp(−L/l₀) only while the gap is clean, and a stray quasiparticle entering the wire can flip the parity.",
    "Braiding Majorana modes does not give a universal gate set. Nayak et al. explain that braiding of Ising-type anyons must be supplemented by other operations.",
  ],
  comparison: [
    "Majorana zero modes (Ising anyons): braiding gives only part of the gate set (Nayak et al.).",
    "Fibonacci anyons: braiding alone is universal, described by Nayak et al. as the simplest non-Abelian theory capable of universal topological computation.",
    "Conventional qubits (spins, transmons): information is local, so it must be protected by active error correction.",
    "ν = 5/2 fractional quantum Hall state: another candidate host of non-Abelian quasiparticles, the 'most prominent' candidate according to Nayak et al. in 2008.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Kitaev", value: "Unpaired Majorana operators at the ends of a 1D wire; ground-state splitting ∝ exp(−L/l₀)" },
    { label: "Mourik et al. (2012)", value: "InSb nanowire with Au and NbTiN contacts; zero-bias peak at fields of order 100 mT" },
    { label: "Topological condition", value: "E_Z > √(Δ² + µ²), with E_Z = gμ_BB/2" },
    { label: "InSb parameters (Mourik et al.)", value: "g ≈ 50 (E_Z/B ≈ 1.5 meV/T); induced gap ≈ 250 µeV; topological transition expected near 0.15 T" },
    { label: "Peak height", value: "Up to ≈ 0.05 × 2e²/h, about 5% of the theoretical zero-temperature value" },
  ],
  article: [
    {
      h: "Kitaev's wire",
      p: [
        "Kitaev started from a simple observation. Storing a qubit in whether a fermion site is empty or full protects it from some errors if sites are far apart, but not from phase errors, because different occupations have different energies. Rewriting each fermion mode as two Majorana operators, he found a 1D superconducting chain in which the Majorana operators on neighbouring sites pair up, leaving the first and last Majorana operators unpaired. The two ends together form one fermion mode at zero energy.",
        "The abstract states the consequence: a finite wire of length L has two ground states, with different fermion parity, whose energy difference is proportional to exp(−L/l₀). Such systems can be used as qubits because they are intrinsically immune to decoherence, in Kitaev's words, provided the parity is not changed by quasiparticles from outside.",
      ],
      formula: ["c₂ⱼ₋₁ = aⱼ + aⱼ†,  c₂ⱼ = (aⱼ − aⱼ†)/i", "ΔE(ground states) ∝ exp(−L / l₀)", "2n Majorana modes → 2ⁿ⁻¹ states per parity sector"],
    },
    {
      h: "The nanowire recipe and the 2012 experiment",
      p: [
        "Mourik et al. summarise the ingredients. A semiconductor nanowire with strong spin-orbit coupling and a large g-factor is placed in contact with an ordinary s-wave superconductor, which induces a pairing gap Δ in the wire. A magnetic field along the wire opens a Zeeman gap. When E_Z exceeds √(Δ² + µ²) the wire becomes a topological superconductor, and Majorana modes appear at its ends as zero-energy bound states. Tunnelling into the end of the wire from a normal contact should then show a conductance peak at zero voltage.",
        "Their InSb wires had g ≈ 50, so E_Z/B ≈ 1.5 meV/T, a spin-orbit length of about 200 nm and an induced gap of about 250 µeV; for µ = 0 they expected the topological phase from about 0.15 T. They saw a zero-bias peak that stayed at zero energy while the field changed over a range of about 300 mT and while gate voltages changed widely. The peak was absent at zero field, when the field was parallel to the spin-orbit field and when superconductivity was removed. Its height reached about 0.05 × 2e²/h, which they note is only about 5% of the theoretical zero-temperature limit; it disappeared at about 300 mK.",
      ],
    },
    {
      h: "Braiding and its limits",
      p: [
        "Nayak et al.'s review explains why such modes matter for computing. Quantum information is stored in the degenerate states of many quasiparticles, and gates are made by braiding them around each other and then measuring. The fault tolerance comes from the non-local encoding, which makes the states immune to local perturbations. For 2n quasiparticles of the Ising type there is a 2ⁿ⁻¹-dimensional space for each total topological charge.",
        "The same review explains why braiding is not the whole story. For the ν = 5/2 quantum Hall state, which shares the Ising-type braiding of Majorana modes, braiding alone is not universal and must be supplemented; Fibonacci anyons, by contrast, are universal by braiding alone. In practice this means that Majorana-based proposals combine braiding or measurement-based parity operations with an additional non-topological ingredient.",
      ],
      table: {
        head: ["Quantity (Mourik et al.)", "Value"],
        rows: [
          ["Material", "InSb nanowire; Au normal contact; NbTiN superconducting contact"],
          ["g-factor", "≈ 50 (E_Z/B ≈ 1.5 meV/T)"],
          ["Induced gap Δ", "≈ 250 µeV"],
          ["Spin-orbit length / energy", "≈ 200 nm / ≈ 50 µeV"],
          ["Field range of zero-bias peak", "about 300 mT"],
          ["Peak height", "≈ 0.05 × 2e²/h"],
          ["Peak disappears at", "≈ 300 mK"],
        ],
        caption: "As reported in arXiv:1204.2792.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Where does the topological phase start?",
      setup: "With g = 50 and Δ = 250 µeV, and µ = 0, the condition is E_Z = gμ_BB/2 > Δ. Find E_Z/B and the threshold field.",
      steps: [
        "E_Z/B = 50 × 57.88 µeV/T / 2 = 1.447 meV/T (paper: ≈ 1.5 meV/T).",
        "B = 0.250 / 1.447 = 0.17 T.",
        "The paper quotes about 0.15 T, the same within the rounding of its inputs.",
      ],
      result: "Under 0.2 T. A large g-factor is what makes the transition reachable at modest fields. QuantumAtlas arithmetic.",
    },
    {
      title: "Size of the zero-bias peak in siemens",
      setup: "The conductance quantum 2e²/h = 77.5 µS. Mourik et al. report peaks up to about 0.05 of it.",
      steps: [
        "0.05 × 77.5 µS = 3.9 µS.",
        "The theoretical zero-temperature peak for a Majorana mode is 2e²/h, so the measured peak is about 5% of it.",
        "Thermal broadening helps explain the gap: 3.5 k_BT at 60 mK = 18 µeV, as the paper notes.",
      ],
      result: "About 4 µS, well below the ideal quantised value. QuantumAtlas arithmetic.",
    },
    {
      title: "How fast does protection grow with length?",
      setup: "Kitaev's splitting scales as exp(−L/l₀). Evaluate it for L/l₀ = 1, 3, 5 and 10.",
      steps: [
        "L/l₀ = 1: 0.37.",
        "L/l₀ = 3: 0.050.",
        "L/l₀ = 5: 0.0067.",
        "L/l₀ = 10: 4.5 × 10⁻⁵.",
      ],
      result: "Every increase of l₀ in length cuts the splitting by a factor e ≈ 2.7. The real l₀ depends on the device, so these are relative values only. QuantumAtlas arithmetic.",
    },
    {
      title: "How many qubits from 2n Majorana modes?",
      setup: "Using Nayak et al.'s 2ⁿ⁻¹ states per parity sector, count the encoded qubits for 4, 8, 12 and 20 modes.",
      steps: [
        "4 modes (n = 2): 2 states → 1 qubit.",
        "8 modes (n = 4): 8 states → 3 qubits.",
        "12 modes (n = 6): 32 states → 5 qubits.",
        "20 modes (n = 10): 512 states → 9 qubits.",
      ],
      result: "With a fixed total parity, 2n modes encode n − 1 qubits; each extra pair of modes adds one qubit. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "How many Majorana operators make one ordinary fermion mode?", a: "Two." },
    { q: "What two ground states does Kitaev's finite wire have?", a: "Two states with opposite fermion parity, split by an energy proportional to exp(−L/l₀)." },
    { q: "Name three ingredients of the nanowire proposal.", a: "A semiconductor nanowire with strong spin-orbit coupling and large g-factor, an s-wave superconductor to induce pairing, and a magnetic field." },
    { q: "Why did Mourik et al. test zero field and a field parallel to the spin-orbit field?", a: "The Majorana interpretation predicts the zero-bias peak should vanish in those cases; seeing it vanish rules out some alternative explanations." },
    { q: "Is braiding of Majorana modes universal for quantum computing?", a: "No. Ising-type braiding must be supplemented by additional operations (Nayak et al.)." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
  ],
  sources: [
    { label: "A. Kitaev, “Unpaired Majorana fermions in quantum wires” (arXiv:cond-mat/0010440)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/0010440" },
    { label: "V. Mourik et al., “Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices” (arXiv:1204.2792)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of materials, parameters, field ranges, peak height and control tests.", href: "https://arxiv.org/abs/1204.2792" },
    { label: "C. Nayak et al., “Non-Abelian anyons and topological quantum computation”, Rev. Mod. Phys. 80, 1083 (2008)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/0707.1889" },
    { label: "QuantumAtlas calculation", note: "Zeeman threshold, conductance, length scaling and mode counting computed with NumPy on 9 December 2026." },
  ],
};
