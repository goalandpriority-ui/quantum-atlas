import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const nuclearSpinQubit: DictionaryTerm = {
  slug: "nuclear-spin-qubit",
  term: "Nuclear Spin Qubit",
  shortDefinition: "A qubit stored in the spin of an atomic nucleus, such as a phosphorus-31 donor in silicon. Nuclear spins interact very weakly with their surroundings, so they hold quantum information for seconds or longer, and they are usually controlled and read out through a nearby electron spin.",
  category: "Hardware & Errors",
  definition: "Many atomic nuclei have a spin, and a spin-½ nucleus in a magnetic field is a natural two-level system. For a ³¹P donor, the nucleus responds to a magnetic field about 1,600 times more weakly than the bound electron does (Pla et al.'s gyromagnetic ratios), which has two consequences. The good one: the nucleus barely notices stray magnetic and electric fields, so its quantum state lasts a very long time. The difficult one: it is hard to address and measure directly. The standard solution, going back to Kane's 1998 proposal, is to pair the nucleus with an electron. A phosphorus atom placed in silicon is a 'donor': its nucleus, ³¹P, has spin ½, and it binds one extra electron. The electron and nucleus interact through the hyperfine coupling, which shifts the nuclear resonance depending on the electron's state and lets the electron's spin be used to read out the nucleus. When the electron is removed (the donor is ionised), the nucleus is even better isolated. In isotopically purified ²⁸Si, which has no nuclear spins of its own, single ³¹P nuclear spins have kept coherence for more than 30 seconds, and two nuclei sharing one electron have been operated as a two-qubit processor above 99% fidelity. Nuclear spins are also the qubits of NMR quantum computing and of some neutral-atom and molecular platforms.",
  technicalDefinition: "For a ³¹P donor in silicon, Pla et al. (2013) give gyromagnetic ratios γ_n = 17.23 MHz/T for the nucleus and γ_e = gμ_B/h = 27.97 GHz/T for the electron (g = 1.9985), and a bulk hyperfine coupling A = 117.53 MHz. When γ_eB₀ ≫ A > 2γ_nB₀ the eigenstates are close to product states of electron and nuclear spin. With the electron present (neutral donor, D⁰), the nuclear resonance frequencies are approximately A/2 ± γ_nB₀, one for each electron state; with the donor ionised (D⁺), the nucleus resonates at γ_nB₀. Readout maps the nuclear state onto the electron by a conditional electron spin-resonance pulse and then reads the electron in single shot by spin-to-charge conversion; because the readout does not disturb the nucleus, it can be repeated (quantum non-demolition).",
  analogy: "A very quiet person in a noisy room who almost never gets distracted, but also speaks too softly to be heard directly. You ask their louder neighbour, who reacts differently depending on what the quiet person is thinking, and you listen to the neighbour instead. The quiet person is the nucleus, the neighbour is the electron, and the reaction is the hyperfine coupling.",
  useCases: [
    "Long-lived quantum memory next to faster electron spin qubits",
    "Donor-based quantum processors in silicon",
    "Qubits for liquid-state NMR quantum computing",
    "Quantum non-demolition readout tests and high-fidelity benchmarking",
  ],
  relatedTerms: [
    { slug: "spin-qubit", term: "Spin Qubit" },
    { slug: "quantum-dot", term: "Quantum Dot" },
    { slug: "nmr-quantum-computing", term: "NMR Quantum Computing" },
    { slug: "hyperfine-qubit", term: "Hyperfine Qubit" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "quantum-non-demolition-measurement", term: "Quantum Non-Demolition Measurement" },
    { slug: "spin-echo", term: "Spin Echo" },
  ],
  misconceptions: [
    "Long coherence does not come for free. Muhonen et al. needed isotopically enriched ²⁸Si and dynamical decoupling to reach 35.6 s; without decoupling the Hahn-echo time was 1.75 s.",
    "The electron is not just a nuisance. It is the tool for reading the nucleus and, in Mądzik et al.'s processor, for entangling two nuclei.",
    "A nuclear spin qubit is not necessarily slow to measure. Pla et al. read it in single shot through the electron, with fidelity above 99.8%.",
    "Interfaces are not the coherence limit everyone assumed. Muhonen et al. report that, contrary to widespread belief, coherence in their nanostructure was not limited by proximity to an interface.",
  ],
  comparison: [
    "Nuclear vs electron spin of the same donor: about 1,600 times smaller gyromagnetic ratio, so slower gates but far longer coherence (Pla et al.; Muhonen et al.).",
    "Ionised (D⁺) vs neutral (D⁰) donor: removing the electron lengthens nuclear coherence, for example 60 ms vs 3.5 ms in Pla et al.",
    "Single nuclei in devices vs NMR ensembles: single-shot readout of one nucleus vs a signal averaged over an astronomical number of molecules in liquid-state NMR (Cory et al.).",
    "Ensemble record: Saeedi et al. (2013) reported ensemble nuclear coherence over 39 minutes in enriched silicon (as reviewed by Burkard et al.).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Readout (Pla et al. 2013)", value: "Single-shot, QND readout of a ³¹P nuclear spin with fidelity > 99.8%" },
    { label: "Coherence (Pla et al.)", value: "T₂ = 60.0 ms (ionised) and 3.5 ms (neutral); gate fidelity > 98%" },
    { label: "Coherence (Muhonen et al. 2014)", value: "³¹P⁺ in ²⁸Si: T₂* = 0.6 s, Hahn echo 1.75 s, CPMG 35.6 s; control fidelity > 99.99%" },
    { label: "Two-nucleus processor (Mądzik et al. 2022)", value: "1q up to 99.95%, 2q 99.37%, SPAM 98.95% (GST); Bell 94.2%; GHZ 92.5%" },
    { label: "Constants (Pla et al.)", value: "γ_n = 17.23 MHz/T; γ_e = 27.97 GHz/T; A = 117.53 MHz (bulk)" },
  ],
  article: [
    {
      h: "A donor in silicon as a two-qubit system",
      p: [
        "Pla et al. describe the ³¹P donor as the solid-state equivalent of a hydrogen atom: its nucleus has spin ½, and the extra nuclear charge binds one extra electron, also spin ½. So a single donor is naturally a two-qubit system. In a field B₀ both spins precess in proportion to their gyromagnetic ratios, 27.97 GHz/T for the electron and 17.23 MHz/T for the nucleus, and they interact through the hyperfine coupling A, which comes from the electron's wave function overlapping the nucleus.",
        "Burkard et al. point to Kane's 1998 proposal for donor nuclear spin qubits in silicon and its argument that silicon's purity and fabrication technology make it a good host. Natural silicon contains the spin-½ isotope ²⁹Si, whose nuclei add magnetic noise; enriching ²⁸Si removes most of it.",
      ],
      formula: ["ν_n(D⁰) ≈ A/2 ± γ_n B₀", "ν_n(D⁺) = γ_n B₀", "ν_e ≈ γ_e B₀ ± A/2"],
    },
    {
      h: "Reading a single nucleus",
      p: [
        "Pla et al. combined single-shot electron spin readout with on-chip electron spin resonance. The electron's resonance frequency depends on the nuclear state through the hyperfine coupling, so a microwave pulse at one of the two frequencies flips the electron only if the nucleus is in a particular state; reading the electron then reveals the nucleus. Because the nucleus is not disturbed, the procedure can be repeated many times and the results combined, which is what made the readout fidelity above 99.8%, the highest for any solid-state qubit at the time, according to the paper.",
        "They then drove the nucleus with radio-frequency pulses. The ionised donor showed T₂ = 60.0 ms and the neutral donor 3.5 ms, with gate fidelity above 98%. They also found the hyperfine coupling of this donor, 114.30 MHz, slightly below the bulk value of 117.52 MHz, which they interpret as a Stark shift caused by the strong electric fields in the gated nanostructure; Kane had proposed exactly such a shift as a way to address individual nuclei.",
      ],
    },
    {
      h: "Thirty seconds",
      p: [
        "Muhonen et al. (2014) repeated the experiment on isotopically enriched ²⁸Si with 800 ppm residual ²⁹Si. For the ionised ³¹P nucleus they measured a Ramsey time T₂* = 0.6 s, corresponding to an NMR linewidth of about 0.5 Hz; a Hahn echo extended coherence to 1.75 s, and CPMG dynamical decoupling to 35.6 s. They reported control fidelity above 99.99% and, from noise spectroscopy, concluded that coherence was not limited by the nearby oxide interface.",
      ],
      table: {
        head: ["Quantity", "Pla et al. (2013)", "²⁸Si device (Muhonen et al. 2014)"],
        rows: [
          ["Ionised nucleus T₂*", "3.3 ms", "0.6 s"],
          ["Ionised nucleus T₂ (Hahn)", "60.0 ms", "1.75 s"],
          ["Ionised nucleus with CPMG", "—", "35.6 s"],
          ["Neutral nucleus T₂ (Hahn)", "3.5 ms", "20.4 ms (device B)"],
          ["Control fidelity", "> 98%", "> 99.99%"],
        ],
        caption: "As reported in each paper; device-to-device variation is significant.",
      },
    },
    {
      h: "Two nuclei, one electron",
      p: [
        "Mądzik et al. (2022) used two ³¹P nuclei about 6.5 nm apart sharing one electron, at B₀ = 1.33 T, with hyperfine couplings A₁ ≈ 95 MHz and A₂ ≈ 9 MHz. Because each nucleus shifts the electron's frequency differently, an electron rotation conditioned on both nuclear states imparts a geometric phase that entangles the nuclei. Gate-set tomography gave single-qubit fidelities up to 99.95%, a two-qubit fidelity of 99.37% and state preparation and measurement fidelity of 98.95%; they prepared Bell states with up to 94.2% fidelity and a three-qubit GHZ state of the two nuclei and the electron with 92.5%.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Resonance frequencies at 1.33 T",
      setup: "Using γ_n = 17.23 MHz/T, γ_e = 27.97 GHz/T and A = 117.53 MHz, find the ionised and neutral nuclear frequencies and the electron frequency at B₀ = 1.33 T (Mądzik et al.'s field).",
      steps: [
        "γ_nB₀ = 17.23 × 1.33 = 22.9 MHz: the ionised-donor nuclear frequency.",
        "Neutral: A/2 ± γ_nB₀ = 58.8 ± 22.9 → 81.7 MHz and 35.8 MHz.",
        "Electron: γ_eB₀ = 37.2 GHz (split by ± A/2 depending on the nucleus).",
        "Ratio γ_e/γ_n = 1,623.",
      ],
      result: "The nucleus resonates in the tens of megahertz, the electron near 37 GHz. QuantumAtlas arithmetic.",
    },
    {
      title: "From T₂* to linewidth",
      setup: "Muhonen et al. relate T₂* = 0.6 s to a linewidth of about 0.5 Hz. Check with Δν = 1/(πT₂*).",
      steps: [
        "1/(π × 0.6) = 0.53 Hz.",
        "Compared with the 22.9 MHz resonance at 1.33 T, that is a fractional linewidth of about 2 × 10⁻⁸.",
      ],
      result: "Half a hertz. QuantumAtlas arithmetic.",
    },
    {
      title: "What each improvement bought",
      setup: "Compare Muhonen et al.'s ionised-nucleus numbers, and Pla et al.'s ionised vs neutral T₂.",
      steps: [
        "CPMG vs Hahn: 35.6 / 1.75 = 20.",
        "Hahn echo, ionised vs neutral (Muhonen device B): 1.75 / 0.0204 = 86.",
        "Pla et al., ionised vs neutral: 60 / 3.5 = 17.",
      ],
      result: "Removing the electron gains one to two orders of magnitude, and dynamical decoupling another factor of 20. QuantumAtlas arithmetic.",
    },
    {
      title: "Error budget of a two-nucleus processor",
      setup: "Convert Mądzik et al.'s fidelities into error rates.",
      steps: [
        "Best single-qubit: 1 − 0.9995 = 0.05%.",
        "Two-qubit: 1 − 0.9937 = 0.63%.",
        "SPAM: 1 − 0.9895 = 1.05%.",
      ],
      result: "Two-qubit error is about 12 times the best single-qubit error, and preparation and measurement are the largest error. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why is a ³¹P donor in silicon called a natural two-qubit system?", a: "It has a spin-½ nucleus and binds one spin-½ electron, and the two interact through the hyperfine coupling." },
    { q: "Why is ²⁸Si used instead of natural silicon?", a: "²⁸Si has no nuclear spin; removing ²⁹Si reduces magnetic noise on the qubits." },
    { q: "What makes the nuclear readout quantum non-demolition?", a: "Reading the electron does not disturb the nuclear state, so it can be measured repeatedly." },
    { q: "At B₀ = 1 T, what is the ionised ³¹P nuclear frequency?", a: "17.23 MHz." },
    { q: "Which extended coherence more in Muhonen et al.: ionising the donor or CPMG decoupling?", a: "Both mattered; CPMG gave a factor of 20 over the Hahn echo, and ionising gave a larger factor (about 86 in their Hahn-echo comparison)." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Guide: nuclear spins and dephasing", href: "/spin-qubit-lab/nuclear-spins-and-dephasing" },
  ],
  sources: [
    { label: "J. J. Pla et al., “High-fidelity readout and control of a nuclear spin qubit in silicon”, Nature 496, 334 (2013)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1302.0047" },
    { label: "J. T. Muhonen et al., “Storing quantum information for 30 seconds in a nanoelectronic device”, Nature Nanotechnology 9, 986 (2014)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1402.7140" },
    { label: "M. T. Mądzik et al., “Precision tomography of a three-qubit donor quantum processor in silicon”, Nature 601, 348 (2022)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2106.03082" },
    { label: "D. G. Cory, M. D. Price and T. F. Havel, “Nuclear magnetic resonance spectroscopy: an experimentally accessible paradigm for quantum computing” (arXiv:quant-ph/9709001)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/9709001" },
    { label: "G. Burkard et al., “Semiconductor spin qubits”, Rev. Mod. Phys. 95, 025003 (2023)", note: "arXiv abstract page and PDF opened 9 December 2026. Source for Kane's proposal and the ensemble record.", href: "https://arxiv.org/abs/2112.08863" },
    { label: "QuantumAtlas calculation", note: "Resonance frequencies, linewidths, coherence ratios and error budgets computed with NumPy on 9 December 2026." },
  ],
};
