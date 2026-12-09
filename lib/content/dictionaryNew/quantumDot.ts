import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumDot: DictionaryTerm = {
  slug: "quantum-dot",
  term: "Quantum Dot",
  shortDefinition: "A nanometre-scale region of semiconductor that confines electrons (or holes) so tightly that their energies become discrete, like the levels of an atom. In quantum technology, quantum dots are used in two ways: to hold single electron spins as qubits, and to emit single photons on demand.",
  category: "Hardware & Errors",
  definition: "In bulk semiconductor, electrons can move freely and their energies form continuous bands. Squeeze an electron into a region only tens of nanometres across, in all three directions, and its allowed energies become a ladder of separate levels; the structure behaves like an artificial atom. There are two common ways to make such a trap. Gate-defined dots are made by placing metal electrodes on top of a semiconductor heterostructure, such as GaAs/AlGaAs or Si/SiGe; voltages on the gates push electrons away from some regions and pool them in others, and the number of electrons in each dot can be set one by one. Self-assembled dots, such as the InAs and InGaAs dots used in the photon sources of Ding et al. and Tomm et al., are small islands embedded in another semiconductor during crystal growth; they trap both an electron and a hole and emit light when the two recombine. Gate-defined dots are the basis of semiconductor spin qubits, proposed by Loss and DiVincenzo in 1998, in which the spin of one trapped electron is the qubit and the exchange interaction between neighbouring dots provides two-qubit gates. Self-assembled dots placed in optical cavities are among the best on-demand single-photon sources. In both cases the attraction is the same: a qubit or photon emitter built with semiconductor fabrication methods.",
  technicalDefinition: "Adding one more electron to a dot costs the charging energy E_C = e²/C, where C is the dot's total capacitance; with orbital spacing E_orb, the addition energy is E_add = E_C + E_orb in the constant-interaction model (Burkard et al. 2023). When E_add is much larger than k_BT and the bias, the electron number is fixed: Coulomb blockade. For spin qubits, the Zeeman splitting gμ_BB sets the qubit frequency (g ≈ 2 in silicon, g = −0.44 in bulk GaAs). Loss and DiVincenzo model two neighbouring single-electron dots by H = J(t) S₁·S₂; pulsing the exchange so that ∫J dt = π (in units ħ = 1) produces a swap, and half of that a √SWAP, which together with single-spin rotations is universal. Readout converts spin to charge, for example by Pauli spin blockade, and detects the charge with a nearby sensor dot or quantum point contact.",
  analogy: "A single-seat room in a building. The walls are made of voltage, not brick. Once one person is inside, letting a second in costs extra energy, the charging energy, so the occupancy stays exactly one. That one occupant's spin, pointing up or down, is the qubit, and opening a door to the next room lets two occupants briefly swap their spins.",
  useCases: [
    "Electron spin qubits in silicon and germanium processors",
    "On-demand single-photon sources for photonic quantum computing and communication",
    "Singlet-triplet and exchange-only multi-spin qubits",
    "Charge sensing for single-shot spin readout",
    "Spin–photon interfaces for quantum networks",
  ],
  relatedTerms: [
    { slug: "spin-qubit", term: "Spin Qubit" },
    { slug: "singlet-triplet-qubit", term: "Singlet-Triplet Qubit" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "nuclear-spin-qubit", term: "Nuclear Spin Qubit" },
    { slug: "cryo-cmos", term: "Cryogenic CMOS Control" },
    { slug: "spin", term: "Spin" },
  ],
  misconceptions: [
    "A quantum dot is not one specific device. Gate-defined dots for spin qubits and self-assembled dots for photon emission are made and used very differently.",
    "The qubit is not the electron's charge. In a spin qubit the charge is fixed by Coulomb blockade and the spin carries the information; charge is used only for readout.",
    "A semiconductor host does not make a spin qubit easy to scale on its own. The 2022 high-fidelity results used isotopically enriched ²⁸Si/SiGe and micromagnets (Xue et al.; Noiri et al.).",
  ],
  comparison: [
    "Gate-defined vs self-assembled: electrically tunable, one electron at a time vs optically active electron–hole system for photon emission.",
    "Silicon vs GaAs host: silicon can be isotopically purified to remove nuclear spins (Burkard et al.); GaAs has nuclear spins on every atom but strong optical transitions.",
    "Single-spin (Loss–DiVincenzo) vs singlet-triplet vs exchange-only qubits: one, two or three electrons per qubit, trading control simplicity against noise sensitivity (Burkard et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposal", value: "Loss and DiVincenzo, Phys. Rev. A 57, 120 (1998): electron spins in coupled single-electron dots, gates by tuning the tunnel barrier" },
    { label: "Two-qubit gate fidelity (Xue et al. 2022)", value: "CZ 99.65 ± 0.15% in a ²⁸Si/SiGe device, by gate-set tomography" },
    { label: "CNOT (Noiri et al. 2022)", value: "99.5% in 103 ns; single-qubit 99.8%; earlier silicon two-qubit gates limited to 98%" },
    { label: "Photon source (Somaschi et al. 2016)", value: "Indistinguishability 0.9956, g⁽²⁾(0) = 0.0028 from a dot in an electrically controlled cavity" },
    { label: "g-factors (Burkard et al.)", value: "≈ 2 for electrons in silicon; −0.44 in bulk GaAs" },
  ],
  article: [
    {
      h: "Confinement and Coulomb blockade",
      p: [
        "Burkard et al.'s review explains the basic physics. A trapped electron repels any other electron trying to join the dot, and the cost of adding one is the charging energy e²/C. If an extra electron must also go into a higher orbital because of the Pauli principle, that orbital spacing adds to it, giving the addition energy. When this exceeds the thermal energy and the applied bias, the electron number is frozen. This Coulomb blockade is the precondition for defining any spin qubit, because the qubit must contain a known number of electrons.",
        "A double dot is the next step. Its charge-stability diagram, measured by sweeping two gate voltages, shows regions labelled by the electron numbers (N₁, N₂), and the lines between them show where an electron can move from one dot to the other. Spin qubits are operated near particular points in this diagram, for example the (1,1) charge state with one electron in each dot.",
      ],
      formula: ["E_C = e² / C", "E_add = E_C + E_orb", "qubit frequency f = g μ_B B / h"],
    },
    {
      h: "Spin qubits: Loss and DiVincenzo",
      p: [
        "Loss and DiVincenzo proposed using the spin of one electron in each dot as the qubit. Two-qubit operations come from lowering the barrier between neighbouring dots so their wave functions overlap, which switches on an exchange interaction J(t) S₁·S₂. Their key observation was that a pulse with ∫J(t)dt = π (with ħ = 1) swaps the two spin states, and a pulse of half that length gives the 'square root of swap', an entangling gate. Combined with single-spin rotations by local magnetic fields, this is universal.",
        "Two results published together in 2022 crossed the 99% two-qubit fidelity often quoted as the surface-code threshold. Xue et al. reported single- and two-qubit gate fidelities all above 99.5% from gate-set tomography in an isotopically enriched ²⁸Si/SiGe device, with a CZ fidelity of 99.65 ± 0.15%, and used the processor for a small variational eigensolver calculation. Noiri et al. reported a CNOT fidelity of 99.5% with a 103 ns gate and single-qubit fidelities of 99.8%, using a micromagnet field gradient for fast electrical spin control. Their abstract notes that the previous two-qubit record in silicon spin qubits was 98%.",
      ],
    },
    {
      h: "Photon emitters",
      p: [
        "Self-assembled dots contain a bound electron–hole pair whose recombination emits a photon. Placed in a micropillar or open microcavity, with gates to stabilise the charge environment, they are among the best on-demand single-photon sources. Somaschi et al. (2016) reported indistinguishability of 0.9956 and g⁽²⁾(0) = 0.0028; Ding et al. (2016) 66% extraction efficiency; Tomm et al. (2021) a 57% probability of a photon at the output of the final fibre. The cavity shortens the emission time through the Purcell effect: Tomm et al. measured 47.5 ps on resonance against 520 ps detuned.",
      ],
      table: {
        head: ["Use", "Typical host", "Headline numbers", "Source"],
        rows: [
          ["Spin qubit (CZ)", "²⁸Si/SiGe, gate-defined", "CZ 99.65%; 1q avg 99.72%", "Xue et al. 2022"],
          ["Spin qubit (CNOT)", "²⁸Si/SiGe, micromagnet", "CNOT 99.5% in 103 ns; 1q 99.8%", "Noiri et al. 2022"],
          ["Photon source", "InGaAs dot in cavity", "M = 0.9956; g⁽²⁾ = 0.0028", "Somaschi et al. 2016"],
          ["Photon source", "Gated dot in open cavity", "57% at fibre output", "Tomm et al. 2021"],
        ],
        caption: "As reported by each paper.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Why the electron number is frozen",
      setup: "Compare the charging energy e²/C for illustrative dot capacitances of 10, 20 and 50 aF with k_BT at 0.1 K and 1 K.",
      steps: [
        "C = 10 aF: E_C = 16.0 meV.",
        "C = 20 aF: 8.0 meV.",
        "C = 50 aF: 3.2 meV.",
        "k_BT at 0.1 K = 8.6 µeV; at 1 K = 86 µeV.",
        "Even the 50 aF case is about 37 times k_BT at 1 K and 370 times at 0.1 K.",
      ],
      result: "Charging energies of millielectronvolts dwarf thermal energy at dilution-refrigerator temperatures, so thermal fluctuations cannot add or remove electrons. Illustrative capacitances; QuantumAtlas arithmetic.",
    },
    {
      title: "Swap and √SWAP times from exchange",
      setup: "With H = J S₁·S₂ and J expressed as a frequency J/h, Loss and DiVincenzo's condition ∫J dt = π (ħ = 1) means a swap takes h/(2J). Compute swap and √SWAP times for J/h = 1, 5 and 20 MHz.",
      steps: [
        "1 MHz: swap 500 ns; √SWAP 250 ns.",
        "5 MHz: 100 ns and 50 ns.",
        "20 MHz: 25 ns and 12.5 ns.",
        "Xue et al. tuned exchange from below 100 kHz to 20 MHz, a range of more than 200 times.",
      ],
      result: "Tens of megahertz of exchange gives gates of tens of nanoseconds, and switching J off by two orders of magnitude keeps idle qubits from interacting. QuantumAtlas arithmetic.",
    },
    {
      title: "What field gives Noiri et al.'s qubit frequency?",
      setup: "Noiri et al. quote a Zeeman energy of about 15,700 MHz and a micromagnet-induced difference dE_Z of about 300 MHz. With g ≈ 2 in silicon, what field is that, and how big is the difference?",
      steps: [
        "g μ_B / h = 27.99 GHz/T for g = 2.",
        "B = 15.7 / 27.99 = 0.56 T.",
        "300 / 15,700 = 1.9%: the two qubits differ in frequency by about 2%, enough to address them separately.",
      ],
      result: "About half a tesla. The micromagnet's gradient both separates the qubit frequencies and enables electric-dipole spin resonance. QuantumAtlas arithmetic.",
    },
    {
      title: "Silicon versus GaAs spin frequencies",
      setup: "Compare the spin-qubit frequency per tesla for g ≈ 2 (silicon) and |g| = 0.44 (bulk GaAs).",
      steps: [
        "Silicon: 2 × 13.996 GHz/T ≈ 28.0 GHz/T.",
        "GaAs: 0.44 × 13.996 ≈ 6.16 GHz/T.",
        "Ratio ≈ 4.5.",
      ],
      result: "A GaAs spin needs about 4.5 times more field for the same frequency. QuantumAtlas arithmetic from Burkard et al.'s g-factors.",
    },
  ],
  practice: [
    { q: "What is Coulomb blockade, and why does a spin qubit need it?", a: "The suppression of electron tunnelling when adding an electron costs more energy than is available; it fixes the electron number, so the qubit has a known charge state." },
    { q: "What pulse condition gives a swap in the Loss–DiVincenzo scheme?", a: "∫J(t)dt = π (mod 2π) with ħ = 1; half that gives √SWAP." },
    { q: "Why is isotopically enriched ²⁸Si used for spin qubits?", a: "²⁸Si has no nuclear spin, so removing ²⁹Si reduces the magnetic noise that dephases the electron spin." },
    { q: "What does a micromagnet do in a silicon spin-qubit device?", a: "It creates a field gradient that separates qubit frequencies and allows fast electrical spin control (EDSR)." },
    { q: "How does a cavity improve a quantum-dot photon source?", a: "It shortens the emission lifetime (Purcell effect) and directs emission into one mode, improving efficiency and indistinguishability." },
  ],
  tryIt: [
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Guide: what a spin qubit is", href: "/spin-qubit-lab/what-a-spin-qubit-is" },
    { label: "Guide: exchange and the swap gate", href: "/spin-qubit-lab/exchange-interaction-and-the-swap-gate" },
  ],
  sources: [
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots”, Phys. Rev. A 57, 120 (1998)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/9701055" },
    { label: "G. Burkard et al., “Semiconductor spin qubits”, Rev. Mod. Phys. 95, 025003 (2023)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of charging and addition energy, g-factors and qubit types.", href: "https://arxiv.org/abs/2112.08863" },
    { label: "X. Xue et al., “Computing with spin qubits at the surface code error threshold”, Nature 601, 343 (2022)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2107.00628" },
    { label: "A. Noiri et al., “Fast universal quantum control above the fault-tolerance threshold in silicon”, Nature 601, 338 (2022)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2108.02626" },
    { label: "N. Somaschi et al., “Near optimal single photon sources in the solid state”, Nature Photonics 10, 340 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1510.06499" },
    { label: "N. Tomm et al., “A bright and fast source of coherent single photons” (arXiv:2007.12654)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2007.12654" },
    { label: "QuantumAtlas calculation", note: "Charging energies (illustrative capacitances), exchange gate times, Zeeman fields and frequency ratios computed with NumPy on 9 December 2026." },
  ],
};
