import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const modularQuantumComputer: DictionaryTerm = {
  slug: "modular-quantum-computer",
  term: "Modular Quantum Computer",
  shortDefinition: "A quantum computer built from many smaller processors (modules) that are linked by shared entanglement, usually distributed with photons, instead of one ever-larger chip or trap. Gates between modules are performed by teleportation, so the network turns into extra connectivity.",
  category: "Hardware & Errors",
  definition: "Every qubit platform runs into practical limits as it grows: a trap can only hold so many ions before gates slow down, a chip can only carry so much wiring, a refrigerator only has so much space. A modular quantum computer avoids building one giant device. It builds many modest ones, each with good local gates, and connects them through a quantum network. The link does not normally move qubits physically from one module to another. Instead, the modules first share an entangled pair, generated for example by having an ion in each module emit a photon and interfering the two photons on a beam splitter. That pair is then used up to teleport a quantum state or a two-qubit gate across the link, with a few bits of classical communication. Because entanglement can be generated in the background and stored, the gate itself is deterministic even when creating the link is probabilistic. The idea has been studied in detail for trapped ions and demonstrated between two ion-trap modules two metres apart.",
  technicalDefinition: "Monroe et al. (arXiv:1208.0391) propose MUSIQC: N = N_ELU·N_q qubits split into elementary logic units (ELUs) of N_q trapped-ion memories with local Coulomb-mediated gates, linked by a probabilistic photonic interface. Communication ions emit photons into fibres routed by a reconfigurable optical cross-connect switch to Bell-state detectors; a type-I (single-photon) link succeeds with probability p = p_e·F·η_D, a type-II (two-photon) link with p = (p_e·F·η_D)²/2, giving a mean connection time τ_E = 1/(Rp). Main et al. (arXiv:2407.00835) demonstrated quantum gate teleportation between two trapped-ion modules about 2 m apart: heralded network-qubit entanglement with 97.15(9)% fidelity, a teleported CZ gate with 86.1(9)% average gate fidelity, and a distributed Grover search with 71% success.",
  analogy: "A city built from neighbourhoods connected by a telephone network rather than one enormous building. Inside a neighbourhood people talk face to face. Between neighbourhoods they first set up a call, which may take several tries, and then exchange what they need. As long as calls can be set up in the background, the city can keep growing by adding neighbourhoods.",
  useCases: [
    "Scaling trapped-ion systems beyond the number of ions that one trap can handle with fast gates",
    "Linking processors in separate cryostats or vacuum systems",
    "Providing all-to-all logical connectivity across modules through gate teleportation",
    "Combining different qubit types, such as memory qubits and communication qubits, in one machine",
  ],
  relatedTerms: [
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "entanglement-swapping", term: "Entanglement Swapping" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "microwave-to-optical-transduction", term: "Microwave-to-Optical Transduction" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "qubit-connectivity", term: "Qubit Connectivity" },
  ],
  misconceptions: [
    "Modules do not exchange qubits through the fibre during a gate. They consume pre-shared entanglement and send classical bits; Main et al. note that teleportation needs one Bell pair and two classical bits per non-local gate.",
    "A probabilistic link does not make the computer probabilistic. The entanglement is heralded, so modules know when it has succeeded and only then use it; the teleported gate is deterministic.",
    "Linking more modules does not by itself give more computing power. If the inter-module link is slow or noisy compared with local gates, it becomes the bottleneck; Main et al.'s teleported gate (86%) was well below their network entanglement fidelity (97%).",
    "Modularity is not specific to ions. Main et al. point out that teleportation is agnostic to the physical channel, and photonic links have been demonstrated with several platforms.",
  ],
  comparison: [
    "Modular vs monolithic: a monolithic processor scales by adding qubits to one device; a modular one adds devices and a network.",
    "Gate teleportation vs direct state transfer: Main et al. explain that sending the quantum state through a lossy channel risks losing it, while teleportation only uses the channel to create entanglement that is heralded first.",
    "Type-I vs type-II photonic links (Monroe et al.): type-I uses one detected photon and needs optical path stability well below a wavelength; type-II uses two-photon coincidence, has a lower success probability at low collection efficiency, but is far less sensitive to path-length drift.",
    "Communication qubits vs memory qubits: communication ions emit photons and are exposed to scattered light; memory qubits hold data and are protected, with the link entanglement swapped into them once heralded (Monroe et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "MUSIQC unit (Monroe et al.)", value: "Elementary logic unit (ELU) of N_q trapped ions; N_q = 10–100 estimated feasible" },
    { label: "Link success probability", value: "Type I: p_e·F·η_D; Type II: (p_e·F·η_D)²/2" },
    { label: "Example link times (Monroe et al.)", value: "Type I ≈ 5 ms; type II ≈ 250 ms (free-space collection F ~ 10⁻²)" },
    { label: "Switching", value: "Optical cross-connect switches with 200–1,100 ports cited as available" },
    { label: "Demonstration (Main et al.)", value: "Modules ~2 m apart; teleported CZ 86.1(9)%; Grover 71% success" },
  ],
  article: [
    {
      h: "Monroe et al.'s modular ion-trap architecture",
      p: [
        "Monroe and co-authors begin from the observation that a quantum computer needs both good quantum memories and a quantum bus to move information between them, and that these are often best made from different physical systems. Their MUSIQC architecture groups trapped-ion qubits into elementary logic units. Inside an ELU, gates use the ions' shared motion, which is fast and deterministic but slows down as the chain grows; they estimate ELUs of 10 to 100 ions should be possible.",
        "Between ELUs, links are photonic and probabilistic. A communication ion is excited and its emitted photon is collected into a single-mode fibre. Fibres from all ELUs go into an optical cross-connect switch, which can route any input to any free output; pairs of outputs meet on a beam splitter with two detectors, a Bell-state analyser. The switch makes the network reconfigurable: any two ELUs can be linked, with up to N_ELU/2 links in parallel. They cite MEMS-based switches with 200 to 1,100 ports as already available.",
      ],
      formula: [
        "Type I:  p = p_e · F · η_D",
        "Type II: p = (p_e · F · η_D)² / 2",
        "Mean connection time: τ_E = 1/(R·p),   R ≈ 0.1 · γ/2π",
      ],
    },
    {
      h: "How fast can modules be linked?",
      p: [
        "In Monroe et al.'s notation p_e is the excitation probability, F the fraction of emitted light collected and η_D the detection efficiency including losses. With an atomic linewidth γ/2π = 20 MHz the repetition rate is R ~ 0.1 × 20 MHz = 2 MHz. For free-space collection F ~ 10⁻² and η_D ~ 0.2, they find τ_E ~ 5 ms for a type-I link with p_e = 0.05, and ~250 ms for a type-II link with p_e ≈ 1. Type II wins once collection improves, because its probability scales with F², and they expect τ_E below 1 ms to be possible with optics integrated into the trap.",
        "Monroe et al. also note that communication ions need not be good memories, because once the link is heralded their entanglement can be swapped immediately into neighbouring memory ions. Scattered excitation light can disturb memory ions, which can be avoided by shuttling the communication ion away or using a different atomic species for it.",
      ],
      table: {
        head: ["Parameter", "Value used by Monroe et al."],
        rows: [
          ["γ/2π", "20 MHz"],
          ["R", "~0.1 γ/2π = 2 MHz"],
          ["F (free-space collection)", "~10⁻²"],
          ["η_D", "~0.2"],
          ["Type I, p_e = 0.05", "τ_E ~ 5 ms"],
          ["Type II, p_e ~ 1", "τ_E ~ 250 ms"],
        ],
        caption: "From Monroe et al., arXiv:1208.0391, Section II.",
      },
    },
    {
      h: "Main et al.'s two-module demonstration",
      p: [
        "Main et al. at Oxford linked two trapped-ion modules, Alice and Bob, about 2 m apart. Each held a ⁸⁸Sr⁺ ion as the network qubit and a ⁴³Ca⁺ ion as the circuit qubit. The network qubits were entangled by a try-until-success process with a herald, reaching 97.15(9)% fidelity, while the circuit qubits stored the computation. Each module then performed a local CZ between its network and auxiliary qubit, measured the network qubit mid-circuit, exchanged the results over a classical TTL link, and applied single-qubit corrections.",
        "Process tomography of the teleported CZ gave an average gate fidelity of 86.1(9)%. They then ran Grover's search on the two modules, which they describe as the first distributed quantum algorithm with multiple non-local two-qubit gates, with a 71% success rate, and built distributed iSWAP and SWAP gates from two and three teleported gates.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reproducing Monroe et al.'s link times",
      setup: "Use R = 0.1 × 20 MHz, F = 10⁻², η_D = 0.2. Type I with p_e = 0.05; type II with p_e = 1.",
      steps: [
        "R = 2 × 10⁶ s⁻¹.",
        "Type I: p = 0.05 × 0.01 × 0.2 = 1.0 × 10⁻⁴ → τ_E = 1/(2 × 10⁶ × 10⁻⁴) = 5 ms.",
        "Type II: p = (1 × 0.01 × 0.2)²/2 = 2.0 × 10⁻⁶ → τ_E = 0.25 s.",
      ],
      result: "Both match the 5 ms and 250 ms quoted by Monroe et al. QuantumAtlas arithmetic from their formulas.",
    },
    {
      title: "What better light collection buys",
      setup: "Keep R and η_D, and raise F to 0.1 and 0.3 (illustrative values for integrated optics). Recompute both link types.",
      steps: [
        "F = 0.1: type I p = 1.0 × 10⁻³ → 0.5 ms; type II p = 2.0 × 10⁻⁴ → 2.5 ms.",
        "F = 0.3: type I p = 3.0 × 10⁻³ → 0.17 ms; type II p = 1.8 × 10⁻³ → 0.28 ms.",
      ],
      result: "A 30-fold improvement in collection makes the type-II link about 900 times faster, because its rate scales with F². The two types become comparable, and the more stable type II becomes attractive. Illustrative F values; QuantumAtlas calculation.",
    },
    {
      title: "Process fidelity behind the 86% teleported gate",
      setup: "For a two-qubit gate (d = 4), average gate fidelity and process fidelity are related by F_avg = (d·F_p + 1)/(d + 1). Find the process fidelity corresponding to Main et al.'s 86.1%.",
      steps: [
        "F_p = [(d + 1)F_avg − 1]/d = (5 × 0.861 − 1)/4.",
        "= (4.305 − 1)/4 = 0.826.",
      ],
      result: "About 83% process fidelity. The gap to the 97% network entanglement suggests that steps other than the photonic link itself, such as the local gates, state transfers and mid-circuit measurements, contributed much of the error. QuantumAtlas arithmetic; the relation is standard and is the one used in O'Brien et al.'s CNOT tomography paper.",
    },
  ],
  practice: [
    { q: "What two resources does gate teleportation between modules consume?", a: "One shared Bell pair and two bits of classical communication." },
    { q: "Why can a probabilistic photonic link still give deterministic gates?", a: "The entanglement is heralded, so it is created and confirmed first; the gate only runs once a link exists." },
    { q: "With F = 0.05, η_D = 0.2, p_e = 1 and R = 2 MHz, what is the type-II link time?", a: "p = (0.01)²/2 = 5 × 10⁻⁵, so τ_E = 1/(2 × 10⁶ × 5 × 10⁻⁵) = 10 ms." },
    { q: "Why does Monroe et al.'s design use separate communication and memory qubits?", a: "Excitation light and emitted photons can disturb memory ions; communication ions only need to hold entanglement briefly before it is swapped into protected memory ions." },
    { q: "What does the optical cross-connect switch provide?", a: "Reconfigurable routing so that any pair of ELUs can be linked, with up to N_ELU/2 links in parallel." },
  ],
  tryIt: [
    { label: "Quantum Teleportation (dictionary)", href: "/dictionary/quantum-teleportation" },
    { label: "Trapped-Ion Qubit (dictionary)", href: "/dictionary/trapped-ion-qubit" },
    { label: "Quantum Repeater (dictionary)", href: "/dictionary/quantum-repeater" },
  ],
  sources: [
    { label: "C. Monroe, R. Raussendorf, A. Ruthven, K. R. Brown, P. Maunz, L.-M. Duan, J. Kim, “Large Scale Modular Quantum Computer Architecture with Atomic Memory and Photonic Interconnects”, arXiv:1208.0391", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the ELU/MUSIQC architecture, link probabilities and times, the optical cross-connect switch and port counts, and the communication-qubit discussion.", href: "https://arxiv.org/abs/1208.0391" },
    { label: "D. Main et al., “Distributed Quantum Computing across an Optical Network Link”, arXiv:2407.00835", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the two-module setup (~2 m, Sr⁺ network and Ca⁺ circuit qubits), 97.15(9)% network entanglement, 86.1(9)% teleported CZ, 71% Grover success and the distributed iSWAP/SWAP circuits.", href: "https://arxiv.org/abs/2407.00835" },
    { label: "J. L. O'Brien et al., “Quantum process tomography of a controlled-not gate”, arXiv:quant-ph/0402166", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the relation between average gate fidelity and process fidelity used in the third worked example.", href: "https://arxiv.org/abs/quant-ph/0402166" },
    { label: "QuantumAtlas calculation", note: "Link times and fidelity conversions computed with NumPy on 9 December 2026. The improved collection efficiencies F = 0.1 and 0.3 are illustrative." },
  ],
};
