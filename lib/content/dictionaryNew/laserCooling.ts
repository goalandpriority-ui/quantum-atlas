import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const laserCooling: DictionaryTerm = {
  slug: "laser-cooling",
  term: "Laser Cooling",
  shortDefinition: "Slowing the motion of atoms, ions or molecules with laser light, by arranging that the particle absorbs photons mostly from the beam that opposes its motion and then re-emits them in random directions. It is the first step in preparing almost every trapped-ion and neutral-atom qubit.",
  category: "Hardware & Errors",
  definition: "An atom absorbs light only near its resonance frequency. If the laser is tuned slightly below resonance (red-detuned), an atom moving towards the laser sees the light Doppler-shifted up, closer to resonance, and absorbs more photons from it. Each absorbed photon pushes the atom back by a small, fixed amount of momentum. The atom then emits a photon in a random direction, so over many cycles the emission kicks average out while the absorption kicks keep opposing the motion. With beams from both directions along each axis, the atom is slowed whichever way it moves; this configuration is called optical molasses. The random kicks also heat the atom a little, so cooling stops at an equilibrium temperature called the Doppler temperature. For quantum computing this matters because qubits that are hot move a lot: trapped ions need cold motion for gates, and neutral atoms need to be cold enough to be captured in optical tweezers. Laser cooling is usually followed by further stages, such as sub-Doppler or sideband cooling, that reach lower temperatures.",
  technicalDefinition: "Tarbutt (2019) summarises the two-level theory. The photon scattering rate from one beam is R = (Γ/2)(I/I_s)/(1 + I/I_s + 4δ²/Γ²), where Γ is the natural linewidth, δ = δ₀ − k·v is the detuning including the Doppler shift, and I_s = πhcΓ/(3λ³) is the saturation intensity. Each scattering transfers momentum ħk, so one beam exerts F = ħkR. For two counter-propagating beams and small speeds, F ≈ −αv with damping constant α = −8ħk²δ₀(I/I_s)/[Γ(1 + I/I_s + 4δ₀²/Γ²)²]. Random recoil from absorption and emission heats the atom, and balance gives the Doppler temperature T_D = ħΓ²(1 + I/I_s + 4δ₀²/Γ²)/(8k_B|δ₀|). At low intensity and δ₀ = −Γ/2 this reaches its minimum, the Doppler limit T_D,min = ħΓ/(2k_B). The recoil velocity per photon is v_r = ħk/m, so stopping a room-temperature atom needs about 10⁴ scattering events and a closed cycling transition.",
  analogy: "Walking into a light rain while running on a treadmill that faces a fan. Drops hitting your front slow you more when you run forward, because you meet more of them; when you drift backwards, the fan behind you does the same. The splashes fly off in all directions, which jostles you a little, so you never stand perfectly still.",
  useCases: [
    "Preparing trapped ions before sideband cooling and gates",
    "Loading neutral atoms from a vapour into a magneto-optical trap and then into tweezers",
    "Sympathetic cooling: cooling a coolant ion that shares motion with qubit ions",
    "Reducing Doppler broadening for precision spectroscopy and atomic clocks",
    "Cooling molecules with engineered quasi-closed transitions",
  ],
  relatedTerms: [
    { slug: "sideband-cooling", term: "Sideband Cooling" },
    { slug: "magneto-optical-trap", term: "Magneto-Optical Trap" },
    { slug: "paul-trap", term: "Paul Trap" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "neutral-atom-qubit", term: "Neutral-Atom Qubit" },
    { slug: "atom-rearrangement", term: "Atom Rearrangement" },
  ],
  misconceptions: [
    "Laser cooling does not heat with the laser's energy. The red detuning means each emitted photon carries slightly more energy than the absorbed one, on average, and that difference comes out of the motion.",
    "The Doppler limit is not the lowest temperature reachable with light. Tarbutt notes that sub-Doppler mechanisms routinely cool atoms below it, and sideband cooling of trapped ions reaches the motional ground state.",
    "More laser power is not always better. The Doppler temperature formula grows with I/I_s, so high intensity raises the final temperature even as it increases the force.",
    "Any atom cannot simply be laser cooled. Thousands of photons must be scattered, so the atom must keep returning to the same ground state; leaks to other states need repump lasers.",
  ],
  comparison: [
    "Evaporative cooling removes the hottest atoms from a trap and reaches lower temperatures but loses particles.",
    "Sideband cooling works on a tightly trapped particle whose motional levels are resolved, and reaches the ground state; Doppler cooling works when the linewidth is larger than the trap frequency.",
    "Sympathetic cooling cools one species by laser-cooling another that shares its motion, so the qubit ion is never illuminated by cooling light.",
    "Cryogenic cooling of the apparatus, as used for superconducting qubits, cools the environment rather than the particle's own motion.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Doppler limit", value: "T_D,min = ħΓ/(2k_B) at δ₀ = −Γ/2, low intensity (Tarbutt)" },
    { label: "Sodium example", value: "Doppler limit 240 µK, recoil 0.03 m/s, damping time 14 µs (Tarbutt)" },
    { label: "Scatterings needed", value: "About 10⁴ to stop an atom from about 300 m/s (Tarbutt)" },
    { label: "Trapped ions", value: "Doppler cooling gives an equivalent temperature of about 1 mK, before sideband cooling (Wineland et al., 1998)" },
    { label: "Molecule example", value: "SrF MOT at about 2.3 mK against a Doppler temperature of 160 µK (Barry et al., 2014)" },
  ],
  article: [
    {
      h: "The scattering force",
      p: [
        "A laser beam of intensity I drives an atomic transition of linewidth Γ. The atom scatters photons at a rate that is largest on resonance and falls as a Lorentzian of width Γ√(1 + I/I_s) on either side. At high intensity the rate saturates at Γ/2, since the atom spends at most half its time in the excited state. Each scattering transfers one photon momentum ħk in the beam direction, while the re-emitted photon goes in a random direction and, averaged over many events, transfers nothing.",
        "With two counter-propagating red-detuned beams, the beam that opposes the atom's motion is Doppler-shifted closer to resonance, so it wins. For small speeds the net force is proportional to −v, a friction force. Tarbutt gives sodium on its 589 nm line, at δ₀ = −Γ and I = I_s per beam, as an example: accelerations of up to 4 × 10⁵ m/s² and a damping time of just 14 µs.",
      ],
      formula: [
        "R = (Γ/2) · (I/I_s) / (1 + I/I_s + 4δ²/Γ²),   δ = δ₀ − k·v",
        "F ≈ −αv,   α = −8ħk²δ₀(I/I_s) / [Γ(1 + I/I_s + 4δ₀²/Γ²)²]",
      ],
    },
    {
      h: "Where cooling stops: the Doppler temperature",
      p: [
        "Near zero speed, absorption from each beam is equally likely, so both absorption and emission kick the atom in random directions. This random walk in momentum heats the atom, while friction cools it. The balance is the Doppler temperature. It depends on detuning: too close to resonance and the friction is weak, too far and the atom scatters too few photons. The table, a QuantumAtlas evaluation of Tarbutt's Eq. (3) at low intensity, shows how quickly T_D rises away from the optimum δ₀ = −Γ/2.",
      ],
      formula: ["T_D = ħΓ² (1 + I/I_s + 4δ₀²/Γ²) / (8 k_B |δ₀|)", "T_D,min = ħΓ / (2 k_B)"],
      table: {
        head: ["Detuning δ₀", "T_D / T_D,min (I ≪ I_s)"],
        rows: [
          ["−Γ/4", "1.25"],
          ["−Γ/2", "1.00"],
          ["−Γ", "1.25"],
          ["−2Γ", "2.13"],
          ["−3Γ", "3.08"],
        ],
        caption: "QuantumAtlas calculation from Tarbutt's Eq. (3), 9 December 2026. At low intensity the ratio is (1 + 4x²)/(4x) with x = |δ₀|/Γ.",
      },
    },
    {
      h: "Laser cooling of trapped ions",
      p: [
        "An ion in a Paul trap is already confined, so laser cooling only has to remove kinetic energy. Wineland et al. (1998) describe Doppler cooling as the first stage, bringing an ion to an equivalent temperature of about 1 mK. At that temperature the ion still occupies many motional quanta of a typical trap, so a second stage, resolved-sideband cooling, is used to reach the ground state. In multi-species machines, the cooling is applied to a separate coolant ion so the qubit ions are not disturbed; Pino et al. (2021) use ¹³⁸Ba⁺ to cool ¹⁷¹Yb⁺ qubits, with a 550 µs Doppler stage after transport.",
        "Doppler cooling requires that the transition linewidth be larger than the trap frequency, so that the ion's motion appears as a Doppler shift rather than as resolved sidebands. Wineland et al. state this condition as γ_rad ≳ ω_z for Doppler cooling and γ_rad ≪ ω_z for resolved-sideband cooling.",
      ],
    },
    {
      h: "Why a closed transition matters",
      p: [
        "Tarbutt points out that the recoil velocity per photon is tiny: v_r = ħk/m is about 0.03 m/s for sodium, while room-temperature atoms move at around 300 m/s, so at least 10⁴ scattering events are needed. The atom must return to the same ground state each time. If it decays to another state even once in a few thousand events, it stops interacting with the laser and the cooling ends. Atoms with hyperfine structure therefore need repump lasers, and molecules, with many vibrational and rotational states, need careful choice of transitions; this is the subject of Tarbutt's review.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Recovering the linewidth from the Doppler limit",
      setup: "Tarbutt gives a Doppler limit of 240 µK for sodium. What linewidth does that imply?",
      steps: [
        "Γ = 2k_B T_D,min / ħ = 2 × 1.380649 × 10⁻²³ × 240 × 10⁻⁶ / 1.054571817 × 10⁻³⁴.",
        "Γ = 6.28 × 10⁷ s⁻¹, so Γ/2π = 10.0 MHz.",
      ],
      result: "A 240 µK limit corresponds to a 10 MHz linewidth, the typical scale of strong alkali-atom transitions. QuantumAtlas arithmetic with CODATA constants.",
    },
    {
      title: "Stopping a sodium atom from 300 m/s",
      setup: "Use λ = 589 nm, mass 23 u and Γ = 6.28 × 10⁷ s⁻¹. Find the recoil velocity, the maximum deceleration ħkΓ/2m and the stopping time and distance at that deceleration.",
      steps: [
        "k = 2π/λ = 1.067 × 10⁷ m⁻¹; v_r = ħk/m = 0.0295 m/s.",
        "Scatterings needed: 300/0.0295 ≈ 10,200.",
        "Maximum deceleration (saturated, one beam): a = ħkΓ/(2m) = 9.3 × 10⁵ m/s².",
        "Time to stop: 300/a = 0.32 ms. Distance: v²/(2a) = 0.049 m.",
      ],
      result: "About 10⁴ photons, a third of a millisecond and 5 cm of travel, if the laser stays resonant as the atom slows. Real slowers must compensate the changing Doppler shift. QuantumAtlas calculation.",
    },
    {
      title: "How cold is a Doppler-cooled ion, in quanta?",
      setup: "Wineland et al. quote about 1 mK after Doppler cooling. Estimate the mean motional quantum number n̄ ≈ k_B T/ħω for trap frequencies of 1 MHz and 2 MHz.",
      steps: [
        "k_B × 1 mK = 1.38 × 10⁻²⁶ J.",
        "ħω at 1 MHz = 6.63 × 10⁻²⁸ J, so n̄ ≈ 20.8.",
        "At 2 MHz, n̄ ≈ 10.4.",
      ],
      result: "Ten to twenty quanta, far from the ground state, which is why sideband cooling follows. QuantumAtlas arithmetic.",
    },
    {
      title: "Thermal speed at the Doppler limit",
      setup: "Sodium at 240 µK: what is the rms speed along one axis, √(k_B T/m)?",
      steps: [
        "k_B T = 3.31 × 10⁻²⁷ J; m = 23 u = 3.82 × 10⁻²⁶ kg.",
        "√(k_B T/m) = √(0.0867) = 0.295 m/s.",
        "This is about 10 times the single-photon recoil velocity of 0.0295 m/s.",
      ],
      result: "At the Doppler limit, atoms still move at tens of centimetres per second, about ten recoil kicks' worth of speed.",
    },
  ],
  practice: [
    { q: "Why is the laser tuned below resonance rather than above?", a: "So that atoms moving towards a beam see it Doppler-shifted closer to resonance and absorb more from it, giving a force opposing the motion. Blue detuning would push atoms faster." },
    { q: "Using Tarbutt's low-intensity formula, what is T_D/T_D,min at δ₀ = −Γ?", a: "(1 + 4)/(4 × 1) = 1.25." },
    { q: "A transition has Γ/2π = 20 MHz. What is its Doppler limit?", a: "ħΓ/(2k_B) = 1.0546 × 10⁻³⁴ × 1.257 × 10⁸ / (2 × 1.381 × 10⁻²³) ≈ 480 µK." },
    { q: "Why do ions undergo a second cooling stage after Doppler cooling?", a: "Doppler cooling leaves them at about 1 mK, which is several to tens of motional quanta in typical traps; gates work best near the ground state, reached by sideband cooling." },
    { q: "Why does raising the laser intensity eventually make the final temperature worse?", a: "In Tarbutt's Eq. (3), T_D grows with 1 + I/I_s: more intensity means more random scattering (heating) without a proportional increase in damping." },
  ],
  tryIt: [
    { label: "Trapped-Ion Lab", href: "/trapped-ion-lab" },
    { label: "Neutral-Atom Lab", href: "/neutral-atom-lab" },
    { label: "Dictionary: sideband cooling", href: "/dictionary/sideband-cooling" },
  ],
  sources: [
    { label: "M. R. Tarbutt, “Laser cooling of molecules” (arXiv:1902.05628)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Eqs. (1)–(3), the sodium example, the Doppler limit and the 10⁴ scattering estimate.", href: "https://arxiv.org/abs/1902.05628" },
    { label: "D. J. Wineland et al., J. Res. Natl. Inst. Stand. Technol. 103, 259 (1998)", note: "arXiv abstract page and PDF opened 9 December 2026. Section 3.1: Doppler cooling to about 1 mK and the condition for resolved-sideband cooling.", href: "https://arxiv.org/abs/quant-ph/9710025" },
    { label: "J. F. Barry et al., “Magneto-optical trapping of a diatomic molecule”, Nature 512, 286 (2014)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1404.5680" },
    { label: "J. M. Pino et al., Nature 592, 209 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Coolant ions and cooling-stage durations.", href: "https://arxiv.org/abs/2003.01293" },
    { label: "CODATA 2022 (Mohr, Newell, Taylor, Tiesinga)", note: "arXiv abstract page and PDF opened 9 December 2026. Constants ħ, k_B and u.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Doppler-temperature ratios, sodium stopping estimates and ion quantum numbers computed with NumPy on 9 December 2026." },
  ],
};
