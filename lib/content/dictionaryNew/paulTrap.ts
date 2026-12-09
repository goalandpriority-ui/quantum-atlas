import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const paulTrap: DictionaryTerm = {
  slug: "paul-trap",
  term: "Paul Trap",
  shortDefinition: "A device that holds charged particles such as atomic ions in free space using a rapidly oscillating (radio-frequency) electric field, sometimes combined with static fields. It is the trap used by most trapped-ion quantum computers.",
  category: "Hardware & Errors",
  definition: "A static electric field alone cannot hold a charged particle in all directions at once: if the field pushes the ion inward along one axis, it pushes outward along another. A Paul trap gets around this by making the field oscillate at radio frequency, typically tens of megahertz. At any instant the ion is pushed in along some directions and out along others, but the push reverses before the ion can move far. Averaged over a cycle, the ion feels a weak net force toward the point or line where the oscillating field is zero, as if it sat in a bowl. The ion then oscillates slowly in this bowl, at its secular frequency of a few megahertz, with a small fast jitter at the drive frequency called micromotion. Trapped-ion quantum computers use linear Paul traps, where the oscillating field vanishes along a line and static voltages on end electrodes confine the ions along that line, so a chain of ions sits on the line with little micromotion. Modern traps are often surface-electrode chips, with all electrodes in one plane and the ions held tens of micrometres above it.",
  technicalDefinition: "In the linear trap analysed by Wineland et al. (J. Res. NIST 103, 259, 1998), the potential near the axis is (V₀ cos Ωt + U_r)(x² − y²)/(2R²) plus a static axial part, where R is the distance from the axis to the electrode surfaces. Each radial coordinate obeys the Mathieu equation d²u/dξ² + [a − 2q cos 2ξ]u = 0 with ξ = Ωt/2 and q_x = 2QV₀/(Ω² m R²) for an ion of charge Q and mass m. For a ≪ q² ≪ 1 the solution is u(t) ≈ A cos(ω t + φ)[1 + (q/2) cos Ωt], a secular oscillation at ω = βΩ/2 with β ≈ √(a + q²/2), modulated by micromotion of relative amplitude q/2. Neglecting micromotion, the ion sits in a harmonic pseudopotential with radial secular frequency ω_r = QV₀/(√2 Ω m R²) = q_x Ω/(2√2). Stable trapping requires (a, q) to lie inside the Mathieu stability region; for a = 0 the edge is at q ≈ 0.908.",
  analogy: "A ball on a saddle-shaped surface. If the saddle stands still, the ball rolls off down one of the low sides. If the saddle spins quickly about its vertical axis, the low sides keep turning into high sides before the ball can roll far, and the ball stays near the centre, wobbling a little with every turn. The spin rate must be in the right range: too slow and the ball escapes, too fast and the confining effect becomes weak.",
  useCases: [
    "Holding chains of ions as qubits in trapped-ion quantum computers",
    "Moving ions between zones of a surface-electrode chip in quantum charge-coupled device architectures",
    "Setting the secular frequencies that two-qubit gates such as the Mølmer–Sørensen gate use as a bus",
    "Optical atomic clocks and precision spectroscopy of single ions",
    "Mass spectrometry, where the stability condition selects a charge-to-mass ratio",
  ],
  relatedTerms: [
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
    { slug: "qccd-architecture", term: "QCCD Architecture" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "decoherence", term: "Decoherence" },
  ],
  misconceptions: [
    "A Paul trap does not use a magnetic field. Confinement comes from oscillating and static electric fields. A trap that uses a strong static magnetic field plus a static electric field is a Penning trap, a different device.",
    "The ion does not sit still at the trap centre. It oscillates at the secular frequency, and those quantised oscillations (phonons) are the shared bus that ion-trap two-qubit gates use.",
    "Micromotion cannot be removed entirely for every ion. It vanishes only at the RF null. In a linear trap the null is a line, so a chain on that line has little excess micromotion; in a point trap only one ion can sit at the null.",
    "Making a trap smaller is not automatically better. Bruzewicz et al. note that anomalous heating grows roughly as d⁻⁴ with ion–electrode distance d, while under a voltage limit the trap frequency only grows as d^(−1/2).",
  ],
  comparison: [
    "A Penning trap uses a static magnetic field for radial confinement and static electric fields for axial confinement; it has no RF but the ions rotate.",
    "An optical tweezer holds neutral atoms with focused laser light rather than electric fields.",
    "Superconducting qubits need no trap at all: the qubits are circuit elements on a chip.",
    "Within Paul traps, a point trap has a single RF null and suits one ion; a linear trap has a line of null and holds chains; a surface-electrode trap is a linear trap with all electrodes in one plane, which is easier to fabricate in large, complex patterns.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Equation of motion", value: "Mathieu equation d²u/dξ² + (a − 2q cos 2ξ)u = 0, ξ = Ωt/2 (Wineland et al.)" },
    { label: "Secular frequency", value: "ω_r = QV₀/(√2 Ω m R²) = q Ω/(2√2) for a ≈ 0, q ≪ 1 (Wineland et al.)" },
    { label: "Typical secular frequency", value: "Somewhat less than half the RF drive frequency (Bruzewicz et al.)" },
    { label: "Typical parameters", value: "Ion–electrode distance 30 µm–1 mm, RF amplitude 10–1000 V at 10–100 MHz (Bruzewicz et al.)" },
    { label: "Stability edge (a = 0)", value: "q ≈ 0.908 (QuantumAtlas Floquet calculation)" },
    { label: "Anomalous heating", value: "Scales roughly as d⁻⁴; about 100× lower when electrodes are cooled to about 4 K (Bruzewicz et al.)" },
    { label: "First surface-electrode trap", value: "²⁴Mg⁺ about 40 µm above gold electrodes, heating about 5 quanta/ms at 5.3 MHz (Seidelin et al., 2006)" },
  ],
  article: [
    {
      h: "Why an oscillating field can confine an ion",
      p: [
        "Earnshaw's theorem rules out a stable minimum of a static electrostatic potential in free space, because the potential satisfies Laplace's equation. A quadrupole potential (x² − y²) is the simplest example: it confines along x and expels along y. Paul's idea was to swap the sign rapidly. If the drive frequency Ω is high compared with the ion's natural response, the ion moves a little outward during one half-cycle, then is pushed back during the next, and because the field is stronger further from the centre, the inward push wins on average.",
        "Mathematically each radial coordinate satisfies the Mathieu equation. Its solutions are either bounded or growing depending on the two dimensionless parameters a (from the static voltage) and q (from the RF amplitude). Inside the stable region, the motion is a slow secular oscillation with a small superimposed oscillation at the drive frequency.",
      ],
      formula: ["d²u/dξ² + [a − 2q cos 2ξ] u = 0,   ξ = Ωt/2", "q_x = 2QV₀ / (Ω² m R²)", "u(t) ≈ A cos(ω_r t + φ) [1 + (q/2) cos Ωt]", "ω_r ≈ q Ω / (2√2)   (a ≈ 0, q ≪ 1)"],
    },
    {
      h: "How good is the pseudopotential approximation?",
      p: [
        "The formula ω_r = qΩ/(2√2) comes from expanding for small q. To see where it breaks down, QuantumAtlas computed the exact characteristic exponent β of the Mathieu equation for a = 0 by integrating it over one period and taking the eigenvalues of the resulting Floquet matrix. This is our own calculation, not a published table. The secular frequency is ω = βΩ/2, and the approximation is β ≈ q/√2.",
      ],
      table: {
        head: ["q", "β exact", "β ≈ q/√2", "Approximation error"],
        rows: [
          ["0.1", "0.07085", "0.07071", "0.2%"],
          ["0.3", "0.21606", "0.21213", "1.8%"],
          ["0.5", "0.37374", "0.35355", "5.4%"],
          ["0.7", "0.56307", "0.49497", "12%"],
          ["0.9", "0.91591", "0.63640", "31%"],
        ],
        caption: "QuantumAtlas Floquet calculation with NumPy, 9 December 2026. The approximation underestimates the secular frequency more and more as q grows, and the motion becomes unstable just above q ≈ 0.908, where β reaches 1 and the secular frequency reaches half the drive frequency.",
      },
    },
    {
      h: "Linear traps, surface traps and micromotion",
      p: [
        "Bruzewicz et al. (2019) describe the two main configurations used for quantum computing. In a point trap the RF field is zero at only one point, so additional ions sit off the null and have excess micromotion whose amplitude grows with their distance from it. In a linear trap the RF field is zero along a line; static voltages on end electrodes confine the ions along that line, and a one-dimensional crystal can sit on the line without excess micromotion. Varying the static voltages also moves ions along the null, which is the basis of shuttling between zones.",
        "Seidelin et al. (2006) demonstrated the surface-electrode version: all electrodes in a single plane, with laser-cooled ²⁴Mg⁺ ions held about 40 µm above gold electrodes. They measured the motional frequencies, compared them with simulations and, from the escape time of ions, inferred a heating rate of about five motional quanta per millisecond at a trap frequency of 5.3 MHz. Planar fabrication is what makes large trap arrays with junctions and many zones practical.",
      ],
    },
    {
      h: "Motional heating and why trap size matters",
      p: [
        "Two-qubit gates in trapped ions use the shared motion of the ion chain as a bus, so anything that heats that motion during a gate causes error. Electric-field noise at the electrode surfaces heats the ions much faster than Johnson noise or blackbody radiation would; since its source is not understood, it is called anomalous heating. Bruzewicz et al. summarise three findings: the heating rate scales roughly as d⁻⁴ with ion–electrode distance; cooling the electrodes from room temperature to about 4 K reduces it by about two orders of magnitude, independent of material; and superconducting electrodes do not appear to change it. Together these point to a surface effect.",
        "This creates a design tension. Smaller traps allow higher trap frequencies and faster gates, but under a fixed voltage limit the frequency only rises as d^(−1/2), while heating rises as d⁻⁴. Larger traps heat less but need larger voltages and larger processors.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Designing a trap for ⁴⁰Ca⁺",
      setup: "A linear trap has R = 0.5 mm and an RF drive of V₀ = 300 V at Ω/2π = 30 MHz. Take the ion mass as 40 u (u = 1.66053906892 × 10⁻²⁷ kg, CODATA 2022) and charge e. Find q and the radial secular frequency.",
      steps: [
        "Ω = 2π × 30 × 10⁶ = 1.885 × 10⁸ rad/s; m = 6.642 × 10⁻²⁶ kg.",
        "q = 2eV₀/(Ω² m R²) = (2 × 1.602 × 10⁻¹⁹ × 300) / ((1.885 × 10⁸)² × 6.642 × 10⁻²⁶ × 2.5 × 10⁻⁷) = 0.163.",
        "Pseudopotential: ω_r/2π = q × 30 MHz / (2√2) = 1.728 MHz.",
        "Exact Floquet result: 1.737 MHz.",
      ],
      result: "q ≈ 0.16 and a radial secular frequency of about 1.73 MHz, roughly one-seventeenth of the drive. At this q the pseudopotential formula is within 0.5%. Illustrative parameters.",
    },
    {
      title: "Shrinking the trap",
      setup: "Keep Ω/2π = 30 MHz but halve R to 0.25 mm. To stay at a reasonable q, lower V₀ to 100 V. What changes?",
      steps: [
        "q scales as V₀/R²: (100/300) × (0.5/0.25)² = 4/3 of the previous value, so q = 0.217.",
        "Pseudopotential frequency: 0.217 × 30/(2√2) = 2.304 MHz; exact: 2.326 MHz.",
        "Heating: if the ion–electrode distance halves, the d⁻⁴ scaling gives 2⁴ = 16 times faster heating.",
      ],
      result: "A one-third higher secular frequency at one-third the voltage, but up to 16× more anomalous heating, the trade-off described by Bruzewicz et al. Illustrative parameters.",
    },
    {
      title: "How much heating during a gate?",
      setup: "Seidelin et al. measured about 5 quanta per millisecond. Treat the rate as constant and estimate the number of quanta gained during gates of 10, 50 and 100 µs.",
      steps: [
        "Rate = 5 quanta/ms = 0.005 quanta/µs, i.e. one quantum every 0.2 ms.",
        "10 µs: 0.05 quanta. 50 µs: 0.25 quanta. 100 µs: 0.5 quanta.",
      ],
      result: "A 100 µs gate in such a trap would add about half a quantum to a mode that should be near its ground state, which is large for a high-fidelity gate. This is why heating rates, electrode cooling and gate speed are linked.",
    },
    {
      title: "Micromotion amplitude",
      setup: "An ion oscillates in the secular motion with amplitude 20 nm in a trap with q = 0.3. How big is the micromotion modulation?",
      steps: [
        "From u(t) ≈ A cos(ω_r t)[1 + (q/2) cos Ωt], the micromotion amplitude is (q/2)A.",
        "q/2 = 0.15, so the micromotion amplitude is 0.15 × 20 nm = 3 nm at the turning points.",
      ],
      result: "This intrinsic micromotion scales with the secular amplitude and is small for a cold ion. Excess micromotion from stray fields pushing the ion off the RF null is a separate effect and must be compensated with static voltages.",
    },
  ],
  practice: [
    { q: "Why can a static electric field not trap an ion in three dimensions?", a: "A static potential in free space satisfies Laplace's equation, so it cannot have a minimum in all directions; confining along one axis forces anti-confinement along another (Earnshaw's theorem)." },
    { q: "With a = 0, what happens to the motion when q is increased past about 0.908?", a: "The Mathieu solutions become unbounded and the ion is lost from the trap. At the edge the secular frequency reaches half the drive frequency." },
    { q: "Double the RF amplitude V₀ with everything else fixed. What happens to q and, approximately, to the secular frequency?", a: "Both double, as long as q stays small enough for the pseudopotential approximation." },
    { q: "Why do quantum computers usually use linear rather than point Paul traps?", a: "A linear trap has a line of zero RF field, so a whole chain of ions can sit there without excess micromotion and ions can be moved along it." },
    { q: "Cooling a trap from room temperature to 4 K reduces anomalous heating by about 100×. If a gate previously gained 0.5 quanta, what would it gain after cooling?", a: "About 0.005 quanta, assuming the gate time and heating mechanism otherwise stay the same." },
  ],
  tryIt: [
    { label: "Trapped-Ion Lab", href: "/trapped-ion-lab" },
    { label: "Dictionary: trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Dictionary: Mølmer–Sørensen gate", href: "/dictionary/molmer-sorensen-gate" },
  ],
  sources: [
    { label: "D. J. Wineland et al., “Experimental issues in coherent quantum-state manipulation of trapped atomic ions”, J. Res. Natl. Inst. Stand. Technol. 103, 259 (1998)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the linear-trap potential, the Mathieu equation, the first-order solution with micromotion, the pseudopotential frequency and ion storage for days.", href: "https://arxiv.org/abs/quant-ph/9710025" },
    { label: "C. D. Bruzewicz, J. Chiaverini, R. McConnell and J. M. Sage, “Trapped-ion quantum computing: Progress and challenges”, Appl. Phys. Rev. 6, 021314 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the typical trap parameters, point vs linear traps, excess micromotion, and the anomalous-heating scalings.", href: "https://arxiv.org/abs/1904.04178" },
    { label: "S. Seidelin et al., “A microfabricated surface-electrode ion trap for scalable quantum information processing”, Phys. Rev. Lett. 96, 253003 (2006)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0601173" },
    { label: "CODATA 2022 (Mohr, Newell, Taylor, Tiesinga)", note: "arXiv abstract page and PDF opened 9 December 2026. Atomic mass constant u.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Mathieu Floquet exponents, stability edge, ⁴⁰Ca⁺ trap examples and heating estimates computed with NumPy on 9 December 2026; trap parameters illustrative." },
  ],
};
