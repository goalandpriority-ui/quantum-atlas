import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const magnetoOpticalTrap: DictionaryTerm = {
  slug: "magneto-optical-trap",
  term: "Magneto-Optical Trap (MOT)",
  shortDefinition: "A trap for neutral atoms (and some molecules) that combines three pairs of red-detuned, circularly polarised laser beams with a magnetic field that is zero at the centre and grows linearly outward. The beams cool the atoms, and the field makes the light push displaced atoms back towards the centre. It is the usual starting point for loading neutral-atom qubits.",
  category: "Hardware & Errors",
  definition: "Optical molasses, made from counter-propagating red-detuned laser beams along three axes, slows atoms down but does not hold them in place: the force depends on velocity, not position, so atoms slowly diffuse out. A magneto-optical trap adds a magnetic field gradient, usually from a pair of coils carrying opposite currents. The field is zero at the centre and increases in every direction. Through the Zeeman effect, the field shifts an atom's energy levels by an amount that grows with its distance from the centre. With the right circular polarisation on each beam, the shifted transition brings the beam that pushes towards the centre closer to resonance, so a displaced atom scatters more light from that beam and is pushed back. The result is a cloud of cold atoms held in a region of a few millimetres. For neutral-atom quantum computers, the MOT is where atoms are collected and pre-cooled before being loaded, one at a time and randomly, into optical tweezers. It does not hold atoms as individual qubits itself.",
  technicalDefinition: "Tarbutt (2019) explains the principle with an atom whose ground state has F = 1 without Zeeman splitting and whose excited state has F′ = 2. Along any beam axis, choose z along the local field. The excited-state Zeeman sublevels split by an amount proportional to the distance from the centre. A photon arriving from the +z side carries spin along −z and drives ΔM = −1; one from the −z side drives ΔM = +1. With red detuning, the ΔM = −1 transitions of an atom displaced to +z are closer to resonance, so it preferentially absorbs from the beam that pushes it back. Because the polarisations are set so that atoms always preferentially absorb photons whose spin is opposite to the local field direction, the same argument holds along every axis. The principle works for any F′ = F + 1 (type-I) system; Barry et al. (2014) describe molecular MOTs, such as SrF, that use F′ ≤ F (type-II) transitions, which give weaker confinement. Doppler cooling inside the MOT is the same as in free space.",
  analogy: "A shallow bowl made of light. The lasers alone are like thick syrup: atoms slow down but drift anywhere. The magnetic field tilts each atom's colour sensitivity depending on where it is, so the further it wanders from the centre, the more strongly it notices the beam pushing it home.",
  useCases: [
    "Collecting and cooling atoms from a vapour or beam as the first stage of neutral-atom experiments",
    "Loading optical tweezer arrays for neutral-atom quantum computers",
    "Starting point for optical clocks and ultracold-collision studies (Barry et al.)",
    "Trapping laser-coolable molecules such as SrF and CaF",
  ],
  relatedTerms: [
    { slug: "laser-cooling", term: "Laser Cooling" },
    { slug: "atom-rearrangement", term: "Atom Rearrangement" },
    { slug: "neutral-atom-qubit", term: "Neutral-Atom Qubit" },
    { slug: "rydberg-blockade", term: "Rydberg Blockade" },
    { slug: "paul-trap", term: "Paul Trap" },
  ],
  misconceptions: [
    "The magnetic field does not hold the atoms by itself. The gradients used (around 10 G/cm) are far too weak for a purely magnetic trap at these temperatures; the force comes from light, steered by the Zeeman shift.",
    "A MOT is not a qubit register. It holds a cloud of many atoms; individual qubits are taken from it into tweezers, where each trap holds at most one atom.",
    "The polarisations matter. Reversing either the coil currents or the circular polarisations turns the restoring force into a pushing force.",
    "MOT temperatures are not always at the Doppler limit. Barry et al.'s SrF MOT ran at about 2.3 mK, about 14 times its Doppler temperature of 160 µK.",
  ],
  comparison: [
    "Optical molasses: same beams, no gradient; cools but does not confine.",
    "Paul trap: confines charged particles with RF electric fields and does not need laser cooling to hold them, only to cool them.",
    "Optical tweezer: a single focused beam that holds one atom by the dipole force; loaded from a MOT.",
    "Magnetic trap: holds atoms in a field minimum using their magnetic moment, without light, but needs atoms already cold and in a suitable state.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Ingredients", value: "Three pairs of red-detuned, circularly polarised beams plus a quadrupole field from coils with opposite currents (Tarbutt)" },
    { label: "Role", value: "Starting point for almost all experiments with ultracold atoms (Tarbutt)" },
    { label: "Atomic MOT temperatures", value: "Below 1 mK for many species (Barry et al., abstract)" },
    { label: "SrF molecular MOT", value: "15 G/cm gradient, about 2.3 mK, Doppler temperature 160 µK, visible from 4 to 30 G/cm (Barry et al.)" },
    { label: "Tweezer loading example", value: "⁸⁷Rb MOT with 9.7 G/cm gradient used to load 100 tweezers (Endres et al., 2016)" },
    { label: "Zeeman scale", value: "μ_B/h = 1.400 MHz per gauss (CODATA 2022)" },
  ],
  article: [
    {
      h: "From molasses to a trap",
      p: [
        "Tarbutt's review builds the MOT in two steps. First comes optical molasses: three orthogonal pairs of counter-propagating, red-detuned beams that damp the velocity of atoms towards zero. Molasses cools but does not trap; atoms random-walk out of the beams. Second, a magnetic field produced by equal and opposite currents in a pair of coils is added. The field is zero at the centre, grows linearly in all directions, points towards the centre along the coil axis and away from it in the perpendicular plane.",
        "The trick is the combination of Zeeman shift and photon spin. Away from the centre, the excited-state sublevels split in proportion to the field. Photons from opposite beams carry opposite spin along the local field, so they drive transitions with opposite ΔM. The beam whose photons drive the transition shifted closer to the red-detuned laser is the one that pushes the atom back. Tarbutt summarises it in one sentence: atoms preferentially absorb photons whose spin is opposite to the magnetic field direction, and these photons always come from the beam pushing towards the centre.",
      ],
    },
    {
      h: "How large is the Zeeman shift in a MOT?",
      p: [
        "The scale is set by the Bohr magneton: μ_B/h ≈ 1.400 MHz per gauss (CODATA 2022). For a level with an effective magnetic moment of one Bohr magneton (a g-factor of 1, chosen here for illustration), the shift grows with distance as μ_B·(dB/dz)·z. The table is a QuantumAtlas calculation for the two gradients quoted in the papers used on this page, and the position at which the shift equals an illustrative 10 MHz detuning.",
      ],
      table: {
        head: ["Gradient", "Zeeman shift per mm (g = 1)", "Distance where shift = 10 MHz"],
        rows: [
          ["9.7 G/cm (Endres et al., ⁸⁷Rb)", "1.36 MHz/mm", "7.4 mm"],
          ["15 G/cm (Barry et al., SrF)", "2.10 MHz/mm", "4.8 mm"],
        ],
        caption: "QuantumAtlas calculation with CODATA μ_B and h, 9 December 2026. Real g-factors differ between transitions, so the numbers show the scale, not a specific atom.",
      },
    },
    {
      h: "MOTs for molecules",
      p: [
        "Extending the MOT to molecules is hard because molecules have many vibrational and rotational states into which they can leak. Barry et al. (2014) reported three-dimensional magneto-optical trapping of strontium monofluoride (SrF) at a temperature of about 2.5 mK, using three repump lasers to keep the molecules cycling. Their MOT operated at a gradient of 15 G/cm and was visible between 4 and 30 G/cm. The molecular transition corresponds to a type-II MOT (F → F′ = F or F − 1), a rarely used configuration in atoms that gives weaker confinement. Their measured temperature, about 2.3 mK from combined methods, was well above the Doppler temperature of ħΓ/(2k_B) = 160 µK they quote for SrF, with Γ = 2π × 7 MHz.",
        "Tarbutt's review describes how later work cooled molecules below the Doppler limit by moving them from the MOT into blue-detuned molasses, reaching 55 µK for CaF against a minimum Doppler temperature of 200 µK.",
      ],
    },
    {
      h: "From a MOT to qubits in tweezers",
      p: [
        "For neutral-atom quantum computing, the MOT is only a reservoir. Barredo et al. (2016) loaded an array of up to 100 optical microtraps, each about 1 µm in radius and about 1 mK deep, from a MOT of ⁸⁷Rb atoms; each trap ended up with one atom with probability of about 0.5. Endres et al. (2016) loaded 100 tweezers from a ⁸⁷Rb MOT with a 9.7 G/cm gradient, reaching a loading probability of about 0.6. The random loading is then corrected by atom rearrangement.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Ratio of MOT temperature to the Doppler temperature for SrF",
      setup: "Barry et al. report T_MOT ≈ 2.3 mK and a Doppler temperature of 160 µK.",
      steps: [
        "2.3 mK / 0.160 mK = 14.4.",
        "Barry et al. also note the trap depth U_MOT/k_B ≈ 10 mK, about 4 times T_MOT, whereas they put typical atomic MOTs at U_MOT/k_B ≈ 1 K, about 1000 times the temperature.",
      ],
      result: "The first molecular MOT was about 14 times hotter than its Doppler limit and relatively shallow, and Barry et al. link the shallow depth to the MOT's short lifetime: molecules in the high-energy tail of the distribution escape.",
    },
    {
      title: "Zeeman shift at the edge of a 1 cm MOT beam",
      setup: "With a gradient of 9.7 G/cm and an illustrative g = 1, how large is the Zeeman shift 5 mm from the centre?",
      steps: [
        "Field at 5 mm: 9.7 G/cm × 0.5 cm = 4.85 G.",
        "Shift: 4.85 G × 1.400 MHz/G = 6.8 MHz.",
      ],
      result: "Several megahertz, comparable to typical detunings and linewidths. This is why such modest gradients are enough to steer the light force. QuantumAtlas arithmetic.",
    },
    {
      title: "Checking the quoted Doppler temperature",
      setup: "Barry et al. give Γ = 2π × 7 MHz and T_D = ħΓ/(2k_B) = 160 µK. Recompute T_D.",
      steps: [
        "Γ = 2π × 7 × 10⁶ = 4.40 × 10⁷ s⁻¹.",
        "ħΓ/(2k_B) = 1.0546 × 10⁻³⁴ × 4.40 × 10⁷ / (2 × 1.381 × 10⁻²³) = 168 µK.",
        "The paper's 160 µK corresponds to Γ/2π ≈ 6.7 MHz, so the quoted 7 MHz is rounded.",
      ],
      result: "About 160–170 µK, consistent with the paper to the precision of its rounded linewidth. QuantumAtlas arithmetic.",
    },
    {
      title: "Why a field of a few gauss does not trap atoms magnetically",
      setup: "Compare the magnetic energy μ_B × 5 G with the thermal energy of an atom at 1 mK.",
      steps: [
        "μ_B × 5 G = 9.274 × 10⁻²⁴ J/T × 5 × 10⁻⁴ T = 4.6 × 10⁻²⁷ J.",
        "k_B × 1 mK = 1.38 × 10⁻²⁶ J.",
        "The magnetic energy is about one third of the thermal energy, and atoms in some sublevels would be pushed out, not held.",
      ],
      result: "The field alone could not confine millikelvin atoms; it works by tuning which beam scatters more. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What does a MOT add to optical molasses?", a: "A magnetic field gradient, which makes the scattering force depend on position as well as velocity, so atoms are pushed back towards the centre." },
    { q: "What happens if the coil current direction is reversed but the beam polarisations are not changed?", a: "The force becomes anti-restoring: displaced atoms scatter more from the beam pushing them outward, so the trap does not work." },
    { q: "Why are atoms loaded into tweezers from a MOT not all single?", a: "Loading is random; in the cited experiments each tweezer ends up with one atom with probability about 0.5–0.6, otherwise empty." },
    { q: "What is a type-II MOT?", a: "A MOT on a transition with F′ ≤ F; Barry et al. note it gives weaker confinement and atypical behaviour, and molecular MOTs like SrF use it." },
    { q: "Using μ_B/h = 1.4 MHz/G and g = 1, what gradient gives a 2 MHz shift per millimetre?", a: "2 MHz/mm ÷ 1.4 MHz/G = 1.43 G/mm = 14.3 G/cm." },
  ],
  tryIt: [
    { label: "Neutral-Atom Lab", href: "/neutral-atom-lab" },
    { label: "Guide: arrays, loading and rearrangement", href: "/neutral-atom-lab/arrays-loading-and-rearrangement" },
    { label: "Dictionary: laser cooling", href: "/dictionary/laser-cooling" },
  ],
  sources: [
    { label: "M. R. Tarbutt, “Laser cooling of molecules” (arXiv:1902.05628)", note: "arXiv abstract page and PDF opened 9 December 2026. Section 4.1 (principle of the MOT) and the CaF sub-Doppler numbers.", href: "https://arxiv.org/abs/1902.05628" },
    { label: "J. F. Barry et al., “Magneto-optical trapping of a diatomic molecule”, Nature 512, 286 (2014)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the SrF gradient, temperatures, Doppler temperature and type-II discussion.", href: "https://arxiv.org/abs/1404.5680" },
    { label: "D. Barredo et al., “An atom-by-atom assembler of defect-free arbitrary 2d atomic arrays”, Science 354, 1021 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1607.03042" },
    { label: "M. Endres et al., “Cold matter assembled atom-by-atom” (arXiv:1607.03044)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 9.7 G/cm gradient and loading probability.", href: "https://arxiv.org/abs/1607.03044" },
    { label: "CODATA 2022 (Mohr, Newell, Taylor, Tiesinga)", note: "arXiv abstract page and PDF opened 9 December 2026. Bohr magneton, h, ħ and k_B.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Zeeman shifts, temperature ratios and energy comparisons computed with NumPy on 9 December 2026; g = 1 and the 10 MHz detuning are illustrative." },
  ],
};
