import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const chargeNoise: DictionaryTerm = {
  slug: "charge-noise",
  term: "Charge Noise",
  shortDefinition: "Random changes in the electric charge near a superconducting island, from charges hopping between defects, from trapped charges moving, or from sudden events such as particle impacts. In qubits whose energy depends on the island's offset charge, these changes shift the qubit frequency and cause dephasing.",
  category: "Hardware & Errors",
  definition: "A superconducting island connected to the rest of a circuit by a Josephson junction feels the charges around it. Electrons trapped in the substrate, in oxide layers or on surfaces act like a small, random gate voltage, which is described by an offset charge n_g measured in units of the Cooper-pair charge 2e. In the original Cooper-pair box, the qubit frequency changed steeply with n_g, so the constantly moving background charge made the frequency jitter and coherence was short. The transmon fixes this by shunting the junction with a large capacitor, which makes the energy levels nearly flat as a function of n_g: the charge sensitivity falls exponentially with √(E_J/E_C). Charge noise has not disappeared, but in a well-designed transmon its effect on the frequency is reduced to hertz or kilohertz levels. It still matters in three ways: for qubits with smaller E_J/E_C, for sudden large charge jumps, and because the same events that move charge, such as cosmic rays and gamma rays, also create quasiparticles and correlated errors across a chip.",
  technicalDefinition: "For the transmon Hamiltonian H = 4E_C(n − n_g)² − E_J cos φ, each level depends periodically on n_g with period 1 (one Cooper pair). Koch et al. (2007) show the dependence is well approximated by E_m(n_g) ≈ E_m(1/4) − (ε_m/2) cos(2πn_g), where the charge dispersion ε_m falls off exponentially as exp(−√(8E_J/E_C)). A change δq in offset charge (in units of e) shifts n_g by δq/2 and shifts the 0→1 frequency by at most π·ε₀₁·|δn_g| for small shifts, where ε₀₁ is the peak-to-peak variation of f₀₁ with n_g. Christensen et al. (Phys. Rev. B 100, 140503, 2019) measured offset-charge noise in a weakly charge-sensitive transmon with Ramsey tomography: a spectrum S_q(f) ∝ 1/f^α with α = 1.93 over five decades and S_q(1 Hz) = 2.9 × 10⁻⁴ e²/Hz, plus frequent discrete jumps larger than 0.1e. Wilen et al. (Nature 594, 369, 2021) found that charge fluctuations on a multi-qubit chip are correlated over more than 600 µm and that jumps come with transient drops in T₁ across the chip.",
  analogy: "A small boat on a lake where the water level keeps changing. A boat on a short mooring rope (Cooper-pair box) is pulled up and down with every change and rocks constantly. A boat on a wide, flat pontoon (transmon) hardly notices small changes in level. Neither boat can ignore a sudden wave from a passing ship, which is the analogue of a large charge jump from a particle impact.",
  useCases: [
    "Choosing E_J/E_C in transmon design so charge dispersion is below the target dephasing rate",
    "Detecting quasiparticle parity switching through the split of a charge-sensitive qubit's frequency",
    "Using charge-sensitive qubits as detectors of particle impacts and correlated charge jumps",
    "Estimating how often offset charge wanders across a full period during long calibrations",
    "Evaluating substrate and surface materials by their background charge behaviour",
  ],
  relatedTerms: [
    { slug: "charge-qubit", term: "Charge Qubit" },
    { slug: "transmon", term: "Transmon" },
    { slug: "quasiparticle-poisoning", term: "Quasiparticle Poisoning" },
    { slug: "flux-noise", term: "Flux Noise" },
    { slug: "two-level-system-defects", term: "Two-Level System Defects" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "anharmonicity", term: "Anharmonicity" },
  ],
  misconceptions: [
    "The transmon is not immune to charge noise. Its frequency still depends on n_g, but by an amount that shrinks exponentially with √(E_J/E_C); at moderate ratios the effect is measurable and is used deliberately in charge-sensitive experiments.",
    "Charge noise is not only a smooth 1/f background. Christensen et al. saw frequent jumps larger than 0.1e that do not fit a picture of small dipole-like fluctuators.",
    "A charge sweet spot does not solve the problem for a Cooper-pair box. Koch et al. note that large slow fluctuations push such a qubit away from its sweet spot and require the gate voltage to be reset.",
    "Charge jumps and quasiparticle bursts are not separate problems. Wilen et al. tie both to absorption of gamma rays and cosmic-ray muons in the substrate.",
  ],
  comparison: [
    "Flux noise couples through a loop's flux and matters for tunable qubits, flux qubits and fluxonium; charge noise couples through an island's offset charge and matters most for Cooper-pair boxes and low-E_J/E_C transmons.",
    "Fluxonium shunts its junction with a large inductance, which also removes offset-charge dependence for a different reason (the island is not isolated).",
    "Two-level-system defects are partly the same microscopic objects: charged defects that tunnel between positions create both low-frequency charge noise and resonant microwave loss.",
    "Quasiparticle tunnelling changes the island charge by exactly one electron, which shifts n_g by one half and moves a charge-sensitive qubit between two frequency branches.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Spectrum (one device)", value: "1/f^α with α = 1.93 over 5 decades; S_q(1 Hz) = 2.9 × 10⁻⁴ e²/Hz (Christensen et al.)" },
    { label: "Discrete jumps", value: "Frequent jumps larger than 0.1e (Christensen et al.)" },
    { label: "Spatial correlation", value: "Charge fluctuations correlated over more than 600 µm (Wilen et al.)" },
    { label: "Transmon suppression", value: "Charge dispersion falls exponentially in √(8E_J/E_C) (Koch et al.)" },
    { label: "First transmon test", value: "Exponential suppression verified, T₁ and T₂ in the microsecond range (Schreier et al., 2008)" },
    { label: "Parity detection", value: "Charge-sensitive transmon used to watch quasiparticle tunnelling in real time (Ristè et al., 2013)" },
  ],
  article: [
    {
      h: "Offset charge and charge dispersion",
      p: [
        "Any island has an offset charge, set by the gate capacitance and by whatever charges sit nearby. Physics only cares about it modulo one Cooper pair, so n_g is a periodic variable from 0 to 1. The energy bands E_m(n_g) of a Cooper-pair box are parabolas with large curvature; those of a transmon are nearly flat cosines. The peak-to-peak spread of a level over one period is its charge dispersion ε_m, and the spread of the qubit frequency is the difference between the dispersions of levels 1 and 0.",
        "The table below is a QuantumAtlas calculation, not a measurement. It diagonalises the transmon Hamiltonian at E_C/h = 250 MHz for several E_J/E_C and reports the peak-to-peak variation of f₀₁ with n_g, together with the largest frequency change a sudden charge jump of 0.1e or 0.5e can cause, taken over all starting values of n_g.",
      ],
      table: {
        head: ["E_J/E_C", "f₀₁ (GHz)", "f₀₁ dispersion (peak to peak)", "Max shift, 0.1e jump", "Max shift, 0.5e jump"],
        rows: [
          ["10", "1.975", "62.8 MHz", "9.83 MHz", "44.4 MHz"],
          ["20", "2.889", "4.35 MHz", "681 kHz", "3.08 MHz"],
          ["30", "3.603", "448 kHz", "70.1 kHz", "317 kHz"],
          ["50", "4.736", "9.91 kHz", "1.55 kHz", "7.01 kHz"],
          ["80", "6.064", "92.7 Hz", "14.5 Hz", "65.5 Hz"],
        ],
        caption: "QuantumAtlas calculation (NumPy, 61 charge states), 9 December 2026. A charge change δq in units of e shifts n_g by δq/2. Each tenfold step down in dispersion needs only a modest increase in E_J/E_C, which is the exponential suppression Koch et al. predicted and Schreier et al. verified.",
      },
    },
    {
      h: "What the noise looks like",
      p: [
        "Christensen et al. (2019) used a weakly charge-sensitive qubit as an electrometer. Repeating Ramsey experiments, they tracked the offset charge over time and found a spectrum close to 1/f² rather than 1/f: α = 1.93 over five decades, with S_q(1 Hz) = 2.9 × 10⁻⁴ e²/Hz. Both the exponent and the size were larger than earlier measurements on single-electron transistors. They also saw frequent jumps of more than 0.1e, and the noise depended on the size of the device, which pointed them to models with charge drift or fluctuating patch potentials rather than small local dipoles.",
        "A steep spectrum means the offset charge wanders a long way over long times. Integrating the reported spectrum from a lower cut-off up to 1 Hz gives the rms wander. From 1 mHz to 1 Hz it is about 0.44e; from one hour (2.8 × 10⁻⁴ Hz) to 1 Hz about 0.80e; from 10⁻⁴ Hz to 1 Hz about 1.28e. Over hours, then, n_g explores much of its period, so a transmon has to tolerate every value of n_g, not just the one it was calibrated at.",
      ],
      formula: ["S_q(f) = S_q(1 Hz) · f^(−α),  α = 1.93", "⟨δq²⟩ = ∫ S_q df = S_q(1 Hz) (f_low^(1−α) − f_high^(1−α)) / (α − 1)"],
    },
    {
      h: "Correlated charge jumps",
      p: [
        "Wilen et al. (2021) measured several charge-sensitive qubits on one chip. Charge fluctuations were highly correlated over more than 600 µm, and discrete jumps came with a strong, brief suppression of T₁ across the millimetre-scale chip. They explained both through a single event: an absorbed gamma ray or cosmic-ray muon frees charge in the substrate, which shifts offset charges near many qubits, and its energy travels as phonons that break Cooper pairs and poison the qubits with quasiparticles. For error correction this is important because the errors are correlated in space and time, the case codes handle worst.",
      ],
    },
    {
      h: "Using charge sensitivity on purpose",
      p: [
        "Charge dispersion is a nuisance for computing but a tool for measurement. A single quasiparticle tunnelling across the junction changes the island charge by e, which shifts n_g by one half and moves the qubit between two frequency branches separated by the full dispersion. Ristè et al. (2013) used a transmon with resolvable charge dispersion, fast readout and feedback to follow these parity switches in real time, and found that quasiparticle tunnelling contributed to relaxation and dephasing only at the millisecond level in their device. Christensen et al. and Wilen et al. likewise rely on qubits designed to be weakly charge-sensitive so that small charge changes become visible as frequency shifts.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How far does the offset charge wander in an hour?",
      setup: "Use the spectrum S_q(f) = 2.9 × 10⁻⁴ e²/Hz × f^(−1.93) from Christensen et al. Integrate from f_low = 1/3600 Hz to 1 Hz.",
      steps: [
        "⟨δq²⟩ = 2.9 × 10⁻⁴ × (f_low^(−0.93) − 1)/0.93.",
        "f_low^(−0.93) = (2.78 × 10⁻⁴)^(−0.93) ≈ 2.03 × 10³.",
        "⟨δq²⟩ ≈ 2.9 × 10⁻⁴ × 2.03 × 10³ / 0.93 ≈ 0.63 e².",
        "rms δq ≈ 0.80e, so n_g moves by about 0.40 on its 0-to-1 scale.",
      ],
      result: "Within an hour the offset charge can move across a large part of its period. Extending the spectrum this far below the measured band is an extrapolation; the measured band was five decades.",
    },
    {
      title: "Worst-case dephasing from a randomly wandering n_g",
      setup: "If n_g is effectively random from one Ramsey shot to the next, the qubit frequency is f̄ − (ε/2)cos(2πn_g) with ε the f₀₁ dispersion. Averaging over uniform n_g gives a Ramsey envelope J₀(πεt). Find the 1/e time.",
      steps: [
        "J₀(x) = 1/e at x ≈ 1.752 (NumPy).",
        "t₁/ₑ = 1.752/(πε).",
        "E_J/E_C = 30, ε = 448 kHz: t₁/ₑ ≈ 1.24 µs.",
        "E_J/E_C = 50, ε = 9.91 kHz: t₁/ₑ ≈ 56 µs.",
        "E_J/E_C = 80, ε = 92.7 Hz: t₁/ₑ ≈ 6.0 ms.",
      ],
      result: "At E_J/E_C = 50 charge noise alone could limit Ramsey coherence to around 56 µs in this worst-case model; at 80 it is far beyond typical T₁. QuantumAtlas model, illustrative parameters.",
    },
    {
      title: "A 0.1e jump on two different transmons",
      setup: "A particle impact shifts the offset charge of nearby qubits by 0.1e. Compare E_J/E_C = 20 and 50 (E_C/h = 250 MHz).",
      steps: [
        "δn_g = 0.05.",
        "E_J/E_C = 20: largest frequency change 681 kHz (from the table).",
        "E_J/E_C = 50: largest frequency change 1.55 kHz.",
        "Over a 20 ns pulse, 681 kHz of detuning adds a phase error of 2π × 681 kHz × 20 ns ≈ 0.086 rad; 1.55 kHz adds 2π × 1.55 kHz × 20 ns ≈ 2 × 10⁻⁴ rad. Over a 1 µs idle the errors grow to 4.3 rad and 0.0097 rad.",
      ],
      result: "The same jump is a serious calibration error at E_J/E_C = 20 and negligible for single gates at 50, though it can still show up in long idle periods and in the quasiparticle burst that often accompanies it.",
    },
    {
      title: "Parity switching seen as two lines",
      setup: "A transmon with E_J/E_C = 30 has a quasiparticle tunnel across its junction. What happens to its frequency?",
      steps: [
        "One electron changes n_g by 1/2.",
        "Shifting n_g by 1/2 changes cos(2πn_g) to −cos(2πn_g), so the frequency moves to the mirror branch.",
        "The separation between branches is ε cos(2πn_g), at most the full dispersion of 448 kHz.",
      ],
      result: "Ramsey fringes show a beat between two frequencies up to 448 kHz apart, and tracking which branch the qubit is on measures the parity, the method Ristè et al. used.",
    },
  ],
  practice: [
    { q: "Why is n_g periodic with period 1 in the transmon Hamiltonian?", a: "n_g is measured in units of 2e, and adding a whole Cooper pair to the island only relabels the charge states, so the spectrum repeats when n_g changes by 1." },
    { q: "A charge change of 1e happens. By how much does n_g change?", a: "By 1/2, because n_g is in units of 2e." },
    { q: "From the QuantumAtlas table, by what factor does the f₀₁ dispersion fall between E_J/E_C = 30 and 50?", a: "448 kHz / 9.91 kHz ≈ 45." },
    { q: "Christensen et al. measured α = 1.93. Why does that make long-time wander larger than for 1/f noise?", a: "With α close to 2, the noise power grows steeply at low frequency, so the integrated variance is dominated by the slowest frequencies and keeps growing as the observation time lengthens, roughly as a power of time rather than logarithmically." },
    { q: "What links charge jumps to quasiparticle errors in Wilen et al.?", a: "Both come from the same particle impacts: absorbed gamma rays or cosmic-ray muons free charge in the substrate and create phonons that break Cooper pairs." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: charge qubit", href: "/dictionary/charge-qubit" },
  ],
  sources: [
    { label: "B. G. Christensen et al., “Anomalous charge noise in superconducting qubits”, Phys. Rev. B 100, 140503 (2019)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1905.13712" },
    { label: "C. D. Wilen et al., “Correlated charge noise and relaxation errors in superconducting qubits”, Nature 594, 369 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2012.06029" },
    { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box”, Phys. Rev. A 76, 042319 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the cosine form of E_m(n_g), the exponential charge dispersion and the sweet-spot discussion.", href: "https://arxiv.org/abs/cond-mat/0703002" },
    { label: "J. A. Schreier et al., “Suppressing charge noise decoherence in superconducting charge qubits”, Phys. Rev. B 77, 180502(R) (2008)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0712.3581" },
    { label: "D. Ristè et al., “Millisecond charge-parity fluctuations and induced decoherence in a superconducting qubit”, Nat. Commun. 4, 1913 (2013)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1212.5459" },
    { label: "QuantumAtlas calculation", note: "Transmon diagonalisation, integrated charge wander and the J₀ dephasing model computed with NumPy on 9 December 2026; parameters illustrative." },
  ],
};
