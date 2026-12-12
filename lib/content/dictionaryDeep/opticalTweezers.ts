import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const opticalTweezers: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Holding single atoms with focused light",
      p: [
        "An optical tweezer is a tightly focused laser beam that traps a small particle at its focus. Arthur Ashkin developed the technique for microscopic particles and living cells (he received half of the 2018 Nobel Prize in Physics for it). In quantum computing, tweezers hold individual neutral atoms, one per trap, in arrays of hundreds to thousands of sites. Each atom is a qubit; the array pattern sets which atoms are close enough to interact.",
        "The trap works through the light's effect on the atom's energy. For light tuned below an atomic resonance (red-detuned), the atom's energy is lowered where the light is brightest, so it is pulled towards the focus. The trap is shallow by everyday standards, around a millikelvin deep, so atoms must first be laser-cooled to tens of microkelvin.",
      ],
      formula: [
        "trap potential:  U(r) ∝ − I(r) / Δ   (red detuning Δ < 0 gives attraction)",
        "peak intensity of a Gaussian beam:  I₀ = 2P / (π w₀²)",
        "Rayleigh range:  z_R = π w₀² / λ",
        "radial/axial trap-frequency ratio:  ω_r / ω_z = √2 z_R / w₀",
      ],
    },
    {
      h: "Building an array",
      list: [
        "Generate many spots with a spatial light modulator (a programmable hologram) or acousto-optic deflectors that split one beam into many.",
        "Load from a cloud of cold atoms. Light-assisted collisions remove atoms in pairs, so each tweezer ends up with either zero or one atom, about half the time each (“collisional blockade”).",
        "Image the array to see which sites are filled.",
        "Use a second, movable tweezer to pick up atoms and move them into the empty target sites. This rearrangement, shown by Endres et al. and by Barredo et al. in 2016, produces defect-free arrays.",
        "Repeat imaging and correction if needed, then run the computation.",
      ],
    },
    {
      h: "Why tweezers suit quantum computing",
      table: {
        head: ["Feature", "Benefit", "Cost"],
        rows: [
          ["Identical atoms", "No fabrication variation between qubits", "Atoms can be lost and must be replaced"],
          ["Programmable geometry", "Any 1D, 2D or 3D pattern; spacing sets interactions", "Optics must be stable over the whole array"],
          ["Movable traps", "Atoms can be shuttled mid-circuit to change connectivity", "Moves take tens to hundreds of µs"],
          ["Trap light far from resonance", "Low photon scattering, long coherence", "Different trap depth for different states causes small frequency shifts"],
        ],
      },
    },
    {
      h: "Limits",
      p: [
        "Each atom stays trapped only for a limited time, so in a large array some atom is lost quite often. Norcia and colleagues showed in 2024 that reloading can keep a 1,225-site array filled for runs longer than a single atom's lifetime. Laser power limits array size, since each site needs milliwatts. Movement speed is limited by heating: move too fast and the atom gains motional energy or is lost.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Intensity at the focus",
      setup: "A tweezer beam of power P = 5 mW focused to a waist w₀ = 1 µm.",
      steps: [
        "I₀ = 2 × 5 × 10⁻³ / (π × 10⁻¹²) W/m²",
        "≈ 3.2 × 10⁹ W/m² ≈ 320 kW/cm²",
      ],
      result: "Huge intensity in a tiny spot from a few milliwatts. Multiply by hundreds of sites and laser power becomes a scaling constraint.",
    },
    {
      title: "A cigar-shaped trap",
      setup: "Wavelength λ = 850 nm, waist 1 µm.",
      steps: [
        "z_R = π × (1 µm)² / 0.85 µm ≈ 3.7 µm",
        "ω_r / ω_z = √2 × 3.7 ≈ 5.2",
      ],
      result: "The trap is about five times stiffer across the beam than along it, so atoms move more freely along the axis. This affects cooling and gate design.",
    },
    {
      title: "How many sites to over-provision",
      setup: "Each site loads with probability 0.5. You need at least 100 atoms for a 100-site target array. How likely is that for 200, 220 or 250 loading sites?",
      steps: [
        "200 sites: P(at least 100 atoms) ≈ 0.53",
        "220 sites: ≈ 0.92",
        "250 sites: ≈ 0.9994",
      ],
      result: "Providing about 2.5 times as many traps as needed makes a full array almost certain after rearrangement, at the cost of more laser power.",
    },
  ],
  practice: [
    { q: "Why does a red-detuned laser trap atoms at its focus?", a: "The atom's energy is lowered where the light is brightest, so it is attracted to the focus." },
    { q: "What is the typical loading probability per tweezer and why?", a: "About 50%, because light-assisted collisions remove atoms in pairs." },
    { q: "What fixes the random gaps in a loaded array?", a: "Imaging and rearranging atoms with a movable tweezer." },
    { q: "What limits how long an atom stays trapped?", a: "Mainly collisions with background gas." },
    { q: "Doubling the beam waist changes the peak intensity by what factor (same power)?", a: "It falls by four times." },
  ],
  tryIt: [
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Guide: arrays, loading and rearrangement", href: "/neutral-atom-lab/arrays-loading-and-rearrangement" },
    { label: "Dictionary: neutral atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Dictionary: Rydberg state", href: "/dictionary/rydberg-state" },
  ],
  sources: [
    { label: "Nobel Prize outreach, “The Nobel Prize in Physics 2018” press release", note: "Opened 12 Dec 2026. Half the prize went to Arthur Ashkin “for the optical tweezers and their application to biological systems”.", href: "https://www.nobelprize.org/prizes/physics/2018/press-release/" },
    { label: "D. Barredo, S. de Léséleuc, V. Lienhard, T. Lahaye and A. Browaeys, “An atom-by-atom assembler of defect-free arbitrary 2D atomic arrays”, arXiv:1607.03042 (Science 354, 2016)", note: "Opened 12 Dec 2026. Up to 50 atoms in 2D arrays, rearranged one by one with a moving optical tweezer.", href: "https://arxiv.org/abs/1607.03042" },
    { label: "M. A. Norcia et al., “Iterative assembly of ¹⁷¹Yb atom arrays with cavity-enhanced optical lattices”, arXiv:2401.16177 (2024)", note: "Opened 12 Dec 2026. Arrays of 1,225 sites filled to 99% by iterative assembly, and kept filled indefinitely by reloading, for runs longer than a single atom's lifetime.", href: "https://arxiv.org/abs/2401.16177" },
    { label: "M. Endres et al., “Atom-by-atom assembly of defect-free one-dimensional cold atom arrays” (2016)", note: "", href: "/research/endres-atom-by-atom-assembly-2016" },
    { label: "S. Ebadi et al., 256-atom quantum simulator (2021)", note: "", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
