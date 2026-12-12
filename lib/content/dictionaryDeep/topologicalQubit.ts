import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Energy-gap values in the examples are illustrative.
export const topologicalQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Information stored in the shape of a system",
      p: [
        "A topological qubit stores quantum information in a global property of a many-particle system rather than in any single particle. Local noise, such as a stray field acting on one spot, cannot change that global property, so the qubit is protected by its physics rather than by active error correction. Gates can be done by braiding: moving quasiparticles called non-Abelian anyons around each other, so that the result depends only on the topology of the paths, not on their exact shape or timing. Alexei Kitaev laid out this idea in a 1997 preprint published in 2003 (see the research page).",
        "The protection is not perfect. It falls off exponentially with the separation between the anyons and is lost if stray quasiparticles enter the system or the temperature is too high compared with the energy gap. But exponential protection built into the hardware could reduce the overhead of error correction considerably.",
      ],
      formula: [
        "residual splitting of the two qubit states:  δE ∝ e^(−L/ξ)",
        "L = separation between anyons,  ξ = coherence length of the material",
        "thermal excitation probability:  ∝ e^(−Δ / k_B T)",
      ],
    },
    {
      h: "Majorana-based designs",
      p: [
        "The most pursued route uses Majorana zero modes: anyon-like states expected at the ends of a semiconductor nanowire coupled to a superconductor, under a magnetic field. Four Majorana modes together store one qubit in their joint parity (whether an extra electron is present). Measurement-based schemes read these parities using interferometry, avoiding the need to physically move the anyons.",
        "Braiding Majorana modes gives only Clifford gates. A universal computer still needs a non-Clifford resource, such as magic states, so Majorana qubits would still use some distillation or similar techniques. Other anyon types (Fibonacci anyons) would be universal by braiding alone but are even harder to realise.",
      ],
    },
    {
      h: "A contested history",
      list: [
        "Several experiments from 2012 onward reported signatures consistent with Majorana modes, but alternative explanations (trivial bound states from disorder) could produce similar signals.",
        "A Nature paper reporting quantised Majorana conductance, published on 28 March 2018, was retracted in March 2021. Data in two figures had been corrected for charge jumps without this being stated, and the authors apologised for insufficient scientific rigour.",
        "In 2025 Microsoft announced a chip it called Majorana 1 and published a Nature paper on interferometric parity measurements; Nature's editors noted that the results do not represent evidence for topological modes, and a commentary in APS Physics said the company's announcement went beyond what the peer-reviewed paper presented. These are the company's claims, and independent confirmation is still pending.",
        "Separately, Google braided non-Abelian Ising anyons encoded in a superconducting processor (Andersen and colleagues, 2022 preprint), and Quantinuum prepared non-Abelian D4 topological order on 27 trapped-ion qubits (Iqbal and colleagues, Nature 2024). These simulate anyons on ordinary qubits, which is a different thing from a hardware topological qubit.",
      ],
    },
    {
      h: "Why it is still pursued",
      p: [
        "If it works, a topological qubit could have error rates far below those of other platforms before any active correction, which would shrink the physical-to-logical overhead. The physics is sound; the open question is materials and fabrication: making clean enough interfaces, large enough gaps and controllable devices.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Exponential protection with distance",
      setup: "Residual splitting scales as e^(−L/ξ).",
      steps: [
        "L/ξ = 5: e^(−5) ≈ 6.7 × 10⁻³",
        "L/ξ = 10: e^(−10) ≈ 4.5 × 10⁻⁵",
      ],
      result: "Doubling the wire length relative to the coherence length improves protection by about 150 times. Long, clean wires are therefore essential.",
    },
    {
      title: "Gap versus temperature",
      setup: "Suppose a topological gap Δ = 20 µeV (an illustrative value) and an operating temperature of 20 mK.",
      steps: [
        "Δ / k_B = 20 × 10⁻⁶ eV / 8.617 × 10⁻⁵ eV/K ≈ 0.23 K",
        "Boltzmann factor: e^(−0.23/0.02) ≈ 9 × 10⁻⁶",
      ],
      result: "Thermal excitations are rare in equilibrium, but real devices often have far more stray quasiparticles than this estimate predicts (quasiparticle poisoning), which breaks parity protection.",
    },
    {
      title: "Majoranas per qubit",
      setup: "A qubit needs a fixed total parity plus one bit of information.",
      steps: [
        "Two Majorana modes define one fermion mode with parity 0 or 1",
        "Four modes give two parities; fixing their total leaves one free bit",
      ],
      result: "So one qubit uses four Majorana modes (a “tetron” layout), and 100 qubits would use 400, plus readout circuitry for each.",
    },
  ],
  practice: [
    { q: "Why is a topological qubit protected from local noise?", a: "Its information is stored in a global property that local perturbations cannot change." },
    { q: "What gates does braiding Majorana modes give?", a: "Clifford gates only; non-Clifford gates need extra resources." },
    { q: "How does protection scale with anyon separation?", a: "Exponentially, as e^(−L/ξ)." },
    { q: "What is quasiparticle poisoning?", a: "Stray quasiparticles entering the device and changing its parity, destroying the stored information." },
    { q: "Has a topological qubit been independently confirmed in hardware?", a: "Not as of the review date; claims remain under scrutiny." },
  ],
  tryIt: [
    { label: "Company: Microsoft", href: "/companies/microsoft" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Dictionary: magic state distillation", href: "/dictionary/magic-state-distillation" },
    { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" },
  ],
  sources: [
    { label: "C. Nayak, S. H. Simon, A. Stern, M. Freedman and S. Das Sarma, “Non-Abelian anyons and topological quantum computation”, arXiv:0707.1889 (Reviews of Modern Physics 80, 1083, 2008)", note: "Opened 12 Dec 2026. Review of non-Abelian anyons, Majorana-based proposals and topological quantum computation.", href: "https://arxiv.org/abs/0707.1889" },
    { label: "H. Zhang et al., “Retraction Note: Quantized Majorana conductance”, Nature 591, 30 (2021), RePEc record", note: "Opened 12 Dec 2026. Retraction notice for the 2018 Nature paper on quantised Majorana conductance.", href: "https://ideas.repec.org/a/nat/nature/v591y2021i7851d10.1038_s41586-021-03373-x.html" },
    { label: "Retraction Watch, “Authors retract Nature Majorana paper, apologize for ‘insufficient scientific rigour’” (8 March 2021)", note: "Opened 12 Dec 2026. The original paper was published on 28 March 2018; data in Fig. 2a and Extended Data Fig. 4b had been corrected for charge jumps without this being stated, and the authors apologised for insufficient scientific rigour.", href: "https://retractionwatch.com/2021/03/08/authors-retract-nature-majorana-paper-apologize-for-insufficient-scientific-rigour" },
    { label: "M. Rini, “Microsoft's claim of a topological qubit faces tough questions”, Physics 18, 68 (21 March 2025)", note: "Opened 12 Dec 2026. Nature's editors said the published results do not represent evidence for topological modes; Microsoft's Majorana 1 announcement went beyond what the peer-reviewed paper presented.", href: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.68" },
    { label: "T. I. Andersen et al., “Non-Abelian braiding of graph vertices in a superconducting processor”, arXiv:2210.10255 (2022)", note: "Opened 12 Dec 2026. Google encoded projective non-Abelian Ising anyons in a superconducting processor and braided them.", href: "https://arxiv.org/abs/2210.10255" },
    { label: "M. Iqbal et al., “Non-Abelian topological order and anyons on a trapped-ion processor”, arXiv:2305.03766 (Nature, 2024, DOI 10.1038/s41586-023-06934-4)", note: "Opened 12 Dec 2026. Quantinuum prepared non-Abelian D4 topological order on 27 qubits of its H2 trapped-ion processor.", href: "https://arxiv.org/abs/2305.03766" },
    { label: "A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons” (2003)", note: "", href: "/research/kitaev-fault-tolerant-anyons-2003" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
