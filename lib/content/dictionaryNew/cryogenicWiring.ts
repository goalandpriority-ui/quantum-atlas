import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cryogenicWiring: DictionaryTerm = {
  slug: "cryogenic-wiring",
  term: "Cryogenic Wiring",
  shortDefinition: "The cables, attenuators, filters and amplifiers that carry control and readout signals between room-temperature electronics and qubits at millikelvin temperatures inside a dilution refrigerator. It must deliver clean signals while adding little heat and little thermal noise, and it is one of the main practical limits on how many qubits a refrigerator can host.",
  category: "Hardware & Errors",
  definition: "Superconducting qubits work at around 10–20 millikelvin, but the electronics that generate their microwave pulses and record their readout signals sit at room temperature. Every qubit therefore needs physical lines running down through the refrigerator's temperature stages, typically from 300 K through about 50 K, 4 K, 1 K and 100 mK to the coldest plate. Two problems arise. First, each cable conducts heat from warmer to colder stages (the passive load), and the signals themselves deposit heat where they are attenuated or dissipated (the active load), while the coldest stage can remove only about 20 microwatts. Second, a cable that touches room temperature carries room-temperature thermal noise, black-body radiation in one dimension, which would excite the qubits unless it is strongly attenuated on the way down. Engineers solve both with careful choices: low-thermal-conductivity cables such as stainless steel on drive lines, superconducting NbTi cables on output lines, attenuators spread across the stages and thermally anchored at each, and filters and amplifiers placed where the cooling power is available. Krinner et al. (2019) worked out and measured such a design for about 50 qubits and estimated that the same refrigerator could support about 150 with denser line integration. Scaling further needs multiplexing, thinner cables or control electronics inside the refrigerator.",
  technicalDefinition: "Krinner et al. model an attenuator of attenuation A at temperature T_att as a beam splitter that transmits a fraction 1/A of the incoming noise and adds (A − 1)/A of the black-body occupation n_BE(T_att, ν), so n_i = n_(i−1)/A_i + (A_i − 1)/A_i · n_BE(T_i, ν), with n_BE = 1/[exp(hν/k_BT) − 1]. At ν = 6 GHz, n_BE(300 K) ≈ 1,041, so reaching n ≈ 10⁻³ at the qubit needs at least about 60 dB of total attenuation. They distribute it as 20 dB at 4 K, 20 dB at the cold plate and 20 dB at the mixing chamber, or similar, choosing each stage's attenuation near n_BE(T_(i−1))/n_BE(T_i) so that power is dissipated where cooling power is largest. Passive load per coaxial cable is set by the thermal conductivity and cross-section of the outer conductor, dielectric and centre conductor between stages, and scales with the square of the cable diameter.",
  analogy: "Running hot-water pipes into a freezer to deliver messages. Each pipe leaks heat into the freezer, and each message arrives with the warmth of the room still in it. You cool the message stage by stage, dumping most of its warmth at the shelves that have the most cooling capacity, so that only a whisper of it reaches the coldest shelf.",
  useCases: [
    "Microwave drive lines for qubit gates",
    "Flux-bias lines for tunable superconducting qubits and couplers",
    "Readout input and output lines, with amplifiers such as JPAs/TWPAs and HEMTs",
    "Budgeting heat and noise when planning larger processors",
  ],
  relatedTerms: [
    { slug: "dilution-refrigerator", term: "Dilution Refrigerator" },
    { slug: "cryo-cmos", term: "Cryogenic CMOS Control" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "josephson-parametric-amplifier", term: "Josephson Parametric Amplifier" },
    { slug: "dispersive-readout", term: "Dispersive Readout" },
    { slug: "flux-noise", term: "Flux Noise" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
  ],
  misconceptions: [
    "More attenuation at the coldest stage is not free. Most of the signal power is dissipated in the attenuator, so it heats the stage with the least cooling power.",
    "Wiring heat is not dominated by the signals. In Krinner et al.'s 50-qubit budget the loads at the cold plate and mixing chamber were split roughly equally between passive and active, and at 50 K and 4 K passive loads dominated.",
    "A cable at millikelvin is not automatically 'cold' for microwaves. Without attenuation, room-temperature thermal photons travel straight down it.",
    "Qubit count is not limited only by cooling power. Krinner et al. found their refrigerator's limit for 50 qubits was the space for coaxial lines, not heat.",
  ],
  comparison: [
    "Stainless-steel coax: low thermal conductivity, used for drive lines (Krinner et al.).",
    "NbTi superconducting coax: with stainless steel, the lowest passive load of the cables compared; used for output lines, which carry the weak readout signal up and are not attenuated (Krinner et al.).",
    "Copper or phosphor-bronze twisted pairs to 4 K, then NbTi twisted pairs: DC lines (Krinner et al.).",
    "Cryo-CMOS control: moves signal generation into the refrigerator to reduce cable count (see the Cryogenic CMOS Control entry).",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Stages (Krinner et al., Bluefors XLD400)", value: "50K 35 K / 4K 2.85 K / Still 882 mK / Cold plate 82 mK / Mixing chamber 6 mK (empty fridge)" },
    { label: "Cooling power", value: "30 W at 45 K; 1.5 W at 4.2 K; 40 mW at 1.2 K; 200 µW at 140 mK; 19 µW at 20 mK" },
    { label: "Attenuation", value: "≥ 60 dB total to bring 300 K noise at 6 GHz to n ≈ 10⁻³" },
    { label: "50-qubit design", value: "124 RF lines: 50 drive, 50 flux, 8 output, 8 read-in, 8 TWPA pump" },
    { label: "Headroom", value: "Loads ≈ 30% of cooling power at cold plate and mixing chamber; ≈ 150 qubits possible with 3× line density" },
  ],
  article: [
    {
      h: "Two problems: heat and thermal photons",
      p: [
        "Krinner et al. separate the heat load on a dilution refrigerator into a passive part, heat conducted down the cables from warmer stages, and an active part, signal power dissipated in attenuators and cables. Their Table 1 shows why both matter: their refrigerator's stages offered 30 W at 45 K, 1.5 W at 4.2 K, 40 mW at 1.2 K, 200 µW at 140 mK and only 19 µW at 20 mK. Every watt that reaches the bottom must be removed by the smallest cooling power.",
        "The second problem is noise. A cable connected to room temperature carries Johnson–Nyquist noise, the one-dimensional version of black-body radiation. At 6 GHz the Bose–Einstein occupation at 300 K is about a thousand photons per mode. Krinner et al. note that the qubit drive signals needed at the chip are small, for example a peak power of −66 dBm for a 30 ns π pulse, but a total attenuation of at least about 60 dB is still needed so that thermal noise reaching the sample corresponds to a photon occupation of a few 10⁻³.",
      ],
      formula: ["n_BE(T, ν) = 1 / [exp(hν / k_B T) − 1]", "n_i = n_(i−1)/A_i + (A_i − 1)/A_i · n_BE(T_i, ν)", "A_i,ref ≈ n_BE(T_(i−1), ν) / n_BE(T_i, ν)"],
    },
    {
      h: "Where to put the attenuators",
      p: [
        "An attenuator behaves like a beam splitter: a 20 dB attenuator transmits 1% of the incoming signal and noise and replaces the remaining 99% with thermal noise at its own temperature, while dissipating 99% of the signal as heat. Placing all the attenuation at the coldest plate would give the lowest noise but heat that plate the most. Krinner et al. choose each stage's attenuation close to the ratio of thermal occupations between it and the stage above, so that each attenuator does just enough to bring the noise down to its own temperature.",
        "For a configuration of 10 dB at 4 K, 20 dB at the cold plate and 30 dB at the mixing chamber, they compute a residual occupation of about 0.0012, only 12% above the 60 dB lower bound of 0.001. Moving 10 dB from the cold plate to 4 K roughly doubles the residual noise.",
      ],
    },
    {
      h: "Cables",
      p: [
        "For passive load, Krinner et al. compare cable types and choose stainless-steel coax (UT85-SS-SS) for drive lines and superconducting NbTi coax (UT85-NbTi) for output lines, the two types with the lowest passive load. In both, the heat flow is dominated by the outer conductor, which has about ten times the cross-section of the centre conductor. DC lines use copper or phosphor-bronze twisted pairs down to 4 K and NbTi twisted pairs below. They also point out that passive load scales with the square of cable diameter, so moving from 0.085-inch to 0.047-inch or thinner coax is an option for more lines.",
      ],
      table: {
        head: ["Stage", "Temperature (empty fridge)", "Cooling power", "Cable length to stage"],
        rows: [
          ["50K", "35 K", "30 W at 45 K", "200 mm"],
          ["4K", "2.85 K", "1.5 W at 4.2 K", "290 mm"],
          ["Still", "882 mK", "40 mW at 1.2 K", "250 mm"],
          ["Cold plate", "82 mK", "200 µW at 140 mK", "170 mm"],
          ["Mixing chamber", "6 mK", "19 µW at 20 mK", "140 mm"],
        ],
        caption: "From Krinner et al., EPJ Quantum Technology 6, 2 (2019), Table 1.",
      },
    },
    {
      h: "A 50-qubit budget",
      p: [
        "Krinner et al. combine their measured loads into a budget for a 50-qubit processor with individual drive and flux lines and multiplexed readout of 6–7 qubits per line: 124 RF lines in total. The largest relative loads, about 30% of the available cooling power, are at the cold plate and mixing chamber, with the mixing chamber then reaching about 14 mK. Loads at 50 K and 4 K are about 20% and 10%, and the still's is negligible. They conclude that the thermal budget would allow about 150 qubits if three times as many coaxial lines could be fitted, by denser integration or a larger refrigerator.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Why 60 dB?",
      setup: "Compute n_BE at 6 GHz for 300 K and divide by 10⁶ (60 dB).",
      steps: [
        "hν/k_BT at 300 K = 9.6 × 10⁻⁴, so n_BE = 1/(e^0.00096 − 1) ≈ 1,041.",
        "1,041 / 10⁶ = 1.04 × 10⁻³.",
        "This is a lower bound, because each attenuator also adds its own thermal noise.",
      ],
      result: "60 dB is the minimum attenuation to reach about 10⁻³ thermal photons from a 300 K source. QuantumAtlas arithmetic, matching Krinner et al.'s figure.",
    },
    {
      title: "Cascading attenuators",
      setup: "Apply n_i = n_(i−1)/A + (A − 1)/A · n_BE(T_i) at 6 GHz with stage temperatures 35 K, 2.85 K, 0.882 K, 0.082 K and 0.006 K, for three configurations (dB at 50K, 4K, Still, CP, MXC).",
      steps: [
        "{0, 20, 0, 20, 20}: n ≈ 2.3 × 10⁻³.",
        "{0, 10, 0, 20, 30}: n ≈ 1.2 × 10⁻³ (Krinner et al. quote ≈ 0.0012).",
        "{0, 0, 0, 20, 20}: n ≈ 0.10.",
      ],
      result: "Removing the 4 K attenuator raises the residual noise about 45-fold even though the cold stages are unchanged. QuantumAtlas calculation, reproducing the paper's value for its chosen configuration.",
    },
    {
      title: "Active heat from drive signals",
      setup: "Krinner et al. use an average −78 dBm per drive line at the chip. With 20 dB at the mixing chamber, 99 times the delivered power is dissipated there. Estimate the load for 50 drive lines.",
      steps: [
        "−78 dBm = 1.6 × 10⁻¹¹ W.",
        "× 99 = 1.6 × 10⁻⁹ W per line.",
        "× 50 = 7.8 × 10⁻⁸ W ≈ 0.08 µW.",
        "Compare 19 µW at 20 mK: about 0.4%.",
      ],
      result: "In this rough estimate, drive-line dissipation at the mixing chamber is small; Krinner et al.'s full budget, including cable losses and flux lines, gives larger active loads. QuantumAtlas arithmetic.",
    },
    {
      title: "Lines per qubit and the scaling problem",
      setup: "The 50-qubit design uses 124 RF lines. Extrapolate linearly to 1,000 qubits, and compare cable diameters.",
      steps: [
        "124 / 50 = 2.48 lines per qubit.",
        "1,000 qubits × 2.48 ≈ 2,480 lines.",
        "Passive load ∝ diameter²: (0.047/0.085)² = 0.31, so thinner cable cuts passive load per line to about a third.",
      ],
      result: "Thousands of lines for a thousand qubits, which motivates thinner cables, multiplexing and cryogenic control electronics. QuantumAtlas arithmetic; linear extrapolation is an illustration, not a design.",
    },
  ],
  practice: [
    { q: "What are the passive and active heat loads of a wiring scheme?", a: "Passive: heat conducted down cables from warmer stages. Active: signal power dissipated in attenuators and cables." },
    { q: "Why is a 20 dB attenuator described as a beam splitter?", a: "It transmits 1% of the incoming signal and noise and replaces 99% with thermal noise at its own temperature." },
    { q: "Why are output lines made of superconducting NbTi rather than attenuated?", a: "The readout signal travels upwards from the qubits and must not be attenuated, and Krinner et al. found NbTi coax among the lowest in passive heat load." },
    { q: "What was the limiting factor for Krinner et al.'s 50-qubit design?", a: "Space for coaxial lines; thermal loads were only about 30% of cooling power at the coldest stages." },
    { q: "How much does halving the cable diameter change passive load?", a: "It reduces it to about one quarter, since passive load scales with diameter squared." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
  ],
  sources: [
    { label: "S. Krinner et al., “Engineering cryogenic setups for 100-qubit scale superconducting circuit systems”, EPJ Quantum Technology 6, 2 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of stage temperatures, cooling powers, attenuation model, cable choices and the 50-qubit budget.", href: "https://arxiv.org/abs/1806.07862" },
    { label: "QuantumAtlas calculation", note: "Thermal occupations, attenuator cascades, drive-line dissipation and line-count extrapolations computed with NumPy on 9 December 2026." },
  ],
};
