import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const ionShuttling: DictionaryTerm = {
  slug: "ion-shuttling",
  term: "Ion Shuttling",
  shortDefinition: "Moving trapped-ion qubits from one place in a trap to another by changing the voltages on the trap's electrodes, together with the related operations of splitting one ion crystal into two, joining two crystals, and swapping the order of ions. It is how a quantum charge-coupled device (QCCD) brings any two qubits together for a gate.",
  category: "Hardware & Errors",
  definition: "In a linear Paul trap the radio-frequency field holds ions on a line, and static voltages on many small electrodes along that line create a potential well for each group of ions. By changing those static voltages smoothly in time, the well can be slid along the line, split into two wells, merged with a neighbour, or rotated, and the ions follow. Because the qubit is stored in internal states of the ion, chosen to be insensitive to electric and magnetic fluctuations, the qubit survives the trip. The motion of the ion, however, is easily disturbed: if the well accelerates too abruptly, the ion is left oscillating, which spoils later two-qubit gates that use the motion as a bus. Shuttling is therefore a control problem: move fast enough that transport does not dominate the run time, but smoothly enough that the ion ends near its motional ground state, or else re-cool it afterwards with a separate coolant ion. In the trapped-ion QCCD architecture, shuttling replaces fixed wiring: instead of connecting every pair of qubits, the machine physically carries ions into a shared gate zone.",
  technicalDefinition: "For a single ion in a harmonic well of angular frequency ω whose centre follows z₀(t), Bowler et al. (2012) write the displacement of the ion's coherent state, in the frame of the well, as α(t) = −√(mω/2ħ) e^(−iωt) ∫₀ᵗ ż₀(t′) e^(iωt′) dt′ (their Eq. 1). The ion returns to its initial motional state whenever the Fourier component of the well's velocity at the trap frequency vanishes over the transport. For a sudden start and stop at constant speed v lasting t_T, |α|² = (mv²/2ħω)·4 sin²(ωt_T/2), which vanishes when ωt_T = 2πN. Practical waveforms use smooth profiles instead because electronics cannot switch instantly. Splitting requires the curvature of the well to pass through zero, which momentarily lowers the confinement; Pino et al. (2021) generate it by adding a quartic term and changing the sign of the quadratic term to form a double well. Swaps rotate a crystal about an axis perpendicular to the trap axis.",
  analogy: "Carrying a full cup of tea across a room. You can walk quickly as long as you start and stop gently, so the tea does not slosh. Lurch forward and stop dead, and it spills, even though the cup arrived. The tea is the ion's motion; the cup's position is the qubit, which arrives either way.",
  useCases: [
    "Bringing any two ions into the same gate zone in a QCCD processor",
    "Separating ions after a gate so that later operations on one do not disturb the other",
    "Moving ions to a separate zone for measurement, so scattered light does not reach idle qubits",
    "Reordering qubits in a crystal with swap operations to implement arbitrary qubit permutations",
    "Pairing each qubit ion with a coolant ion so it can be re-cooled after transport",
  ],
  relatedTerms: [
    { slug: "qccd-architecture", term: "QCCD Architecture" },
    { slug: "paul-trap", term: "Paul Trap" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "sideband-cooling", term: "Sideband Cooling" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
    { slug: "hyperfine-qubit", term: "Hyperfine Qubit" },
  ],
  misconceptions: [
    "Shuttling does not usually damage the qubit state. The internal levels are chosen to be insensitive to the fields used for transport; the cost is motional heating and time.",
    "Faster is not automatically worse. Bowler et al. moved an ion 370 µm in 8 µs and ended with n̄ ≈ 0.2, close to where it started. What matters is the shape of the waveform relative to the trap period.",
    "Transport is not the only overhead. In the Pino et al. machine, the authors identify cooling after transport, not transport itself, as the runtime bottleneck.",
    "Shuttling is not the same as swapping qubits in a superconducting chip. No information is copied: the same physical ion travels with its state.",
  ],
  comparison: [
    "Superconducting processors connect qubits through fixed couplers and move information with SWAP gates, each built from two-qubit gates.",
    "Neutral-atom processors move atoms with optical tweezers instead of electrode voltages.",
    "Photonic links between separate ion traps are another way to connect distant ions, at the cost of probabilistic photon collection.",
    "Within ion traps, shuttling competes with using a single long chain in which all ions share modes; a long chain needs no transport, but gates become slower and harder to isolate as the chain grows.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Fast diabatic transport", value: "One ⁹Be⁺ ion moved 370 µm in 8 µs (16 trap periods at about 2 MHz), n̄ ≈ 0.1 → 0.2 (Bowler et al., 2012)" },
    { label: "Fast separation", value: "Two ions split in 55 µs with n̄ ≈ 2 each; chains of up to 9 ions separated (Bowler et al.)" },
    { label: "Earlier adiabatic separation", value: "About 2 ms (cited by Bowler et al.)" },
    { label: "QCCD primitive durations", value: "Intrazone shift 58 µs, interzone shift 283 µs, split/combine 128 µs, swap 200 µs (Pino et al., Table II)" },
    { label: "Cooling stages after transport", value: "Doppler 550 µs, sideband 850 µs and 650 µs, versus a 25 µs two-qubit gate (Pino et al., Table III)" },
    { label: "Stray-field control", value: "Axial shim set to a few V/m, typically < 30 V/m, for reliable split/combine (Pino et al.)" },
  ],
  article: [
    {
      h: "Why trapped-ion machines move their qubits",
      p: [
        "Two-qubit gates between ions use a shared mode of motion. In one long chain every ion shares modes with every other, but the modes crowd together in frequency as the chain grows, and laser beams must be focused on individual ions with little light on neighbours. The QCCD proposal that Pino et al. set out to demonstrate keeps crystals small and moves ions between them instead. Pino et al. list the requirements: a trap with multiple zones, fast transport, high-fidelity gates, a second species to cool crystals back towards the ground state after transport, and the ability to run transport and gates in parallel.",
        "Their machine used ¹⁷¹Yb⁺ as the qubit and ¹³⁸Ba⁺ as the coolant, two gate zones, and three transport primitives. A linear shift moves a well along the RF null; a split divides a four-ion crystal into two two-ion crystals, and a combine reverses it; a swap rotates a four-ion crystal to reverse the qubit order. Qubits are sorted for each layer of gates with a parallel odd-even sort, which needs O(N) steps for N qubits.",
      ],
      table: {
        head: ["Operation (Pino et al.)", "Duration (µs)"],
        rows: [
          ["Intrazone shift (110 µm)", "58"],
          ["Interzone shift", "283"],
          ["Split or combine", "128"],
          ["Swap", "200"],
          ["Doppler cooling stage", "550"],
          ["Sideband cooling, axial and radial", "850"],
          ["Sideband cooling, axial", "650"],
          ["Two-qubit gate", "25"],
          ["Single-qubit π/2", "5"],
        ],
        caption: "From Pino et al., Tables II and III. The paper notes that interpolation between operations and electronic delays add about 10% to each transport time, and that each primitive adds under about two quanta per mode.",
      },
    },
    {
      h: "Diabatic transport: arriving cold without moving slowly",
      p: [
        "Early experiments moved ions adiabatically, over times much longer than a trap period, so that the motion was hardly disturbed. Bowler et al. note that a separation of one or two ions from a group of three took 2 ms, and that separation, transport and re-cooling together took about 100 times longer than a gate. Their goal was to move on the timescale of the gates themselves.",
        "Their result: a ⁹Be⁺ ion in a well of about 2 MHz, cooled near the ground state (n̄ ≈ 0.1), was carried 370 µm in 8 µs, which is 16 oscillation periods. During transport the ion was pushed into a displaced coherent state with n̄ ≈ 1.6, but the waveform brought it back to n̄ ≈ 0.2 at the end. Two ions were transported with similar results, and separating a two-ion crystal took 55 µs with about 2 quanta left in each ion.",
      ],
      formula: [
        "α(t) = −√(mω/2ħ) e^(−iωt) ∫₀ᵗ ż₀(t′) e^(iωt′) dt′   (Bowler et al., Eq. 1)",
        "sudden start, constant v, stop at t_T:   |α(t_T)|² = (m v² / 2ħω) · 4 sin²(ω t_T / 2)",
      ],
    },
    {
      h: "Why smooth waveforms matter: a QuantumAtlas calculation",
      p: [
        "The constant-velocity formula shows why exact timing would be needed without smoothing. QuantumAtlas evaluated it for Bowler's numbers: ⁹Be⁺ (mass taken as 9 u), ω/2π = 2 MHz, 370 µm in 8 µs, so v = 46.25 m/s. The prefactor mv²/2ħω is about 12,000, so the ion's excitation midway can reach about 48,000 quanta, and it only returns to the ground state if ωt_T is an exact multiple of 2π. This idealised sudden-start profile is not what the experiment used; it is the reason real waveforms ramp the velocity smoothly, which suppresses the Fourier component at the trap frequency over a wider range of timings.",
      ],
      table: {
        head: ["Trap frequency error", "ωt_T / 2π", "Final n̄ (sudden start/stop)"],
        rows: [
          ["0", "16.00", "0"],
          ["0.5%", "16.08", "≈ 3,000"],
          ["1%", "16.16", "≈ 11,000"],
          ["2%", "16.32", "≈ 34,000"],
        ],
        caption: "QuantumAtlas calculation from Bowler et al., Eq. 2, 9 December 2026. The experiment's measured n̄ ≈ 1.6 during transport and ≈ 0.2 after shows how much the smooth profile helps compared with this worst case.",
      },
    },
    {
      h: "Stray fields, splitting and the time budget",
      p: [
        "Splitting is the most delicate primitive. As the single well turns into two, its curvature passes through zero and confinement is briefly weak, so any stray electric field pushes the crystal off centre. Pino et al. report that a successful split/combine required the axial shim field to be set to a few V/m, typically below 30 V/m, and that it drifts by less than 5 V/m during a day. Transport failures were rare and detected automatically, so affected data could be discarded.",
        "For the whole machine, transport and cooling dominate the clock. The paper describes the cooling procedures as the current runtime bottleneck, to be reduced by better transport and cooling methods. For an N = 6 quantum volume circuit, about 15 random SU(4) gates compiled to 45 two-qubit gates, and the paper's Fig. 2b breaks down the time spent on each operation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Time budget for one remote two-qubit gate",
      setup: "Using Pino et al.'s durations, estimate the time for a split, an interzone shift, a combine and one two-qubit gate, with and without a full set of cooling stages.",
      steps: [
        "Transport only: 128 + 283 + 128 = 539 µs. Adding the 25 µs gate gives 564 µs, so the gate is 25/564 = 4.4% of the time.",
        "Adding Doppler (550 µs) and both sideband stages (850 + 650 µs) brings the total to 2,614 µs, and the gate becomes 25/2,614 = 1.0% of it.",
        "Pino et al. do not run every cooling stage before every gate in this simple way; the sum is only an upper sketch built from their table.",
      ],
      result: "Moving and re-cooling can take tens of times longer than the gate itself, which is why the paper names cooling as the runtime bottleneck. QuantumAtlas arithmetic.",
    },
    {
      title: "How many trap periods did Bowler's transport take?",
      setup: "The well frequency was about 2 MHz and the transport took 8 µs over 370 µm.",
      steps: [
        "One period is 1/(2 MHz) = 0.5 µs.",
        "8 µs / 0.5 µs = 16 periods.",
        "Average speed 370 µm / 8 µs = 46 m/s, about 170 km/h.",
      ],
      result: "Sixteen oscillations is fast compared with earlier millisecond transports, yet the ion ended with n̄ ≈ 0.2.",
    },
    {
      title: "Sensitivity of an ideal sudden move",
      setup: "With mv²/2ħω ≈ 12,000 (from the numbers above), what final excitation follows from a trap frequency 1% higher than designed, if the well starts and stops abruptly?",
      steps: [
        "ωt_T/2π becomes 16 × 1.01 = 16.16.",
        "sin²(π × 16.16) = sin²(0.16π) = 0.232.",
        "n̄ = 4 × 12,000 × 0.232 ≈ 11,000.",
      ],
      result: "A 1% error would wreck an abrupt transport; smooth velocity profiles are designed so that the residual excitation is far less sensitive to such errors. QuantumAtlas calculation.",
    },
    {
      title: "Sorting qubits on a line",
      setup: "Pino et al. use a parallel odd-even sort, which needs O(N) steps. For N = 6 qubits, how many rounds of neighbour swaps does an odd-even transposition sort need in the worst case?",
      steps: [
        "Odd-even transposition sort finishes in at most N rounds.",
        "For N = 6, at most 6 rounds of parallel compare-and-swap on alternating pairs.",
        "Each round may involve several transport primitives, so sorting can take more operations than the gates it enables, as the paper notes.",
      ],
      result: "Up to 6 rounds for 6 qubits; with hundreds of microseconds per primitive, a single permutation costs milliseconds.",
    },
  ],
  practice: [
    { q: "Why must the ion's internal qubit states be chosen to be insensitive to electric and magnetic fields for shuttling?", a: "Because transport moves the ion through changing fields and the qubit must keep its phase; Pino et al. use magnetic-field-insensitive clock states for this reason." },
    { q: "In Bowler et al., the ion reached n̄ ≈ 1.6 midway but ended at n̄ ≈ 0.2. How is that possible?", a: "The motion during transport is a displaced coherent state in the frame of the moving well. A suitable waveform makes the displacement return to zero at the end." },
    { q: "Which QCCD primitive in Pino et al. is the longest, and how long does it take?", a: "The interzone shift, 283 µs." },
    { q: "Why does splitting need precise control of stray electric fields?", a: "During a split the confining curvature passes through zero, so a small stray field displaces the crystal strongly and can leave ions in the wrong well." },
    { q: "What role does the ¹³⁸Ba⁺ ion play in Pino et al.?", a: "It is a coolant: it is laser-cooled to remove motional energy added by transport without disturbing the ¹⁷¹Yb⁺ qubits." },
  ],
  tryIt: [
    { label: "Trapped-Ion Lab", href: "/trapped-ion-lab" },
    { label: "Guide: all-to-all connectivity and moving ions", href: "/trapped-ion-lab/all-to-all-connectivity-and-moving-ions" },
    { label: "Dictionary: QCCD architecture", href: "/dictionary/qccd-architecture" },
  ],
  sources: [
    { label: "R. Bowler et al., “Coherent diabatic ion transport and separation in a multi-zone trap array” (arXiv:1206.0780)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 370 µm / 8 µs transport, n̄ values, 55 µs separation, Eqs. (1)–(2) and the 2 ms earlier separation.", href: "https://arxiv.org/abs/1206.0780" },
    { label: "J. M. Pino et al., “Demonstration of the trapped-ion quantum CCD computer architecture”, Nature 592, 209 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Tables II and III, transport primitives, shim fields and the cooling bottleneck.", href: "https://arxiv.org/abs/2003.01293" },
    { label: "QuantumAtlas calculation", note: "Constant-velocity excitation, timing sensitivity and time-budget arithmetic computed with NumPy on 9 December 2026." },
  ],
};
