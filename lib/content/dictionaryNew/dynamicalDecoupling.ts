import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const dynamicalDecoupling: DictionaryTerm = {
  slug: "dynamical-decoupling",
  term: "Dynamical Decoupling",
  shortDefinition: "Protecting idle qubits from slow noise by applying a sequence of fast π pulses that repeatedly flip the qubit, so that unwanted phase accumulated in one interval is undone in the next; it extends the spin echo to many pulses and is used on idle qubits in almost every modern device.",
  category: "Error Correction",
  definition: "A qubit waiting for its turn in a circuit is not safe. Slow drifts in its frequency, magnetic-field noise or always-on couplings to neighbours keep adding phase. The spin echo, a single π pulse in the middle of the wait, undoes phase from noise that stays constant during the wait. Dynamical decoupling (DD) generalises this: a train of π pulses, spaced so that the qubit spends equal time 'upside down' and 'right side up', cancels noise that changes slowly compared with the pulse spacing. More pulses cancel faster-changing noise. Common sequences include CPMG (all pulses about one axis), XY4 (alternating X and Y pulses) and their nested or randomised versions. DD costs no extra qubits and only uses single-qubit pulses, so compilers routinely insert it into idle periods, but the pulses themselves must be good, or their own errors pile up.",
  technicalDefinition: "For pure dephasing with frequency noise δω(t), the accumulated phase under a pulse sequence is φ = ∫ y(t) δω(t) dt, where y(t) = ±1 flips sign at each π pulse. The coherence decay is χ = (1/π)∫ S(ω) F(ωT)/ω² dω, with S(ω) the noise spectrum and F the filter function of the sequence: each sequence suppresses noise below roughly N/(2T) for N pulses in time T and passes a band near that frequency. CPMG places pulses at times (k − ½)T/N about a single axis; XY4 alternates X, Y, X, Y and is robust to pulse amplitude errors for arbitrary input states; UDD (Uhrig) uses unevenly spaced pulses, and KDD uses a 20-pulse cycle built to cancel pulse errors. DD also refocuses static couplings: an echo on one qubit of a ZZ-coupled pair cancels the conditional phase. Limitations are finite pulse width, pulse errors, and noise at frequencies comparable to the pulse rate, including T1 processes, which DD cannot undo.",
  analogy: "Imagine walking on a slowly tilting deck. If you turn around every few steps, the tilt that pushed you left now pushes you right, and you end up near where you started. Turn more often and you can cope with a deck that tilts faster. But each turn must be clean: if every turn is slightly off, the small errors add up.",
  useCases: [
    "Protecting idle qubits during long circuits and mid-circuit measurements",
    "Suppressing static ZZ crosstalk between neighbouring qubits",
    "Extending coherence in quantum memories and sensors",
    "Noise spectroscopy: mapping S(ω) by varying the pulse spacing",
  ],
  relatedTerms: [
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "composite-pulse", term: "Composite Pulse" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
  ],
  misconceptions: [
    "Dynamical decoupling does not fix energy relaxation. It refocuses phase errors from slow noise; T1 decay still sets a hard limit.",
    "More pulses are not always better. Each pulse adds its own error, and noise near the pulse rate is not suppressed.",
    "DD does not protect against fast, white noise. Noise that changes faster than the pulse spacing averages in, not out.",
    "All sequences are not equal. A sequence with every pulse about the same axis protects only some states against pulse errors.",
  ],
  comparison: [
    "Dynamical decoupling versus spin echo: the echo is DD with one pulse; DD uses many pulses to handle faster noise.",
    "Dynamical decoupling versus error correction: DD needs no extra qubits but only works on slow noise and cannot detect errors; error correction handles arbitrary noise at a large qubit cost.",
    "CPMG versus XY4: CPMG is ideal for states along its pulse axis; XY4 protects all states and is more tolerant of pulse amplitude errors.",
    "Dynamical decoupling versus decoherence-free subspaces: DD averages noise away actively; decoherence-free subspaces encode in states that the noise does not affect at all.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Idea", value: "π pulses flip the sign of accumulated phase" },
    { label: "Protects against", value: "Noise slower than the pulse spacing" },
    { label: "Common sequences", value: "CPMG, XY4, KDD, UDD" },
    { label: "Cannot fix", value: "T1 relaxation and fast (white) noise" },
  ],
  article: [
    {
      h: "Filtering noise in time",
      p: [
        "Without pulses, a frequency offset δω adds phase δω·t steadily. With pulses, the sign of the qubit's sensitivity flips at each π pulse, so the phase becomes ∫ y(t) δω(t) dt with y = ±1. If δω is constant over the whole wait, equal times with y = +1 and y = −1 cancel it exactly. If δω wanders, only the part that changes during a single interval survives. In frequency terms, the sequence is a filter: it blocks noise far below the pulse rate, and the more pulses, the higher the cutoff.",
        "In practice noise spectra fall with frequency (1/f-like noise from charge, flux or magnetic fluctuations), so pushing the filter's pass band to higher frequencies removes most of the noise. The limit comes from the pulses themselves. A π pulse with a 1% amplitude error leaves a 0.01π rotation behind, and with pulses all about one axis these leftovers add coherently for some input states. Alternating axes, as in XY4, makes the leftovers cancel to first order.",
      ],
      formula: [
        "φ = ∫₀ᵀ y(t) δω(t) dt,   y(t) = ±1",
        "CPMG pulse times: t_k = (k − ½) T / N",
        "Noise suppressed below ≈ N / (2T)",
        "N pulses with amplitude error ε about one axis: residual rotation ≈ N ε π",
      ],
    },
    {
      h: "Simulated coherence after 20 µs (50 kHz rms frequency noise)",
      table: {
        head: ["Pulses N", "Slow noise (τc = 100 µs)", "Faster noise (τc = 5 µs)"],
        rows: [
          ["0 (free)", "≈ 0", "≈ 0"],
          ["1 (echo)", "0.54", "0.02"],
          ["4 (CPMG)", "0.96", "0.50"],
          ["16 (CPMG)", "0.997", "0.95"],
        ],
        caption: "QuantumAtlas Monte Carlo simulation of Ornstein–Uhlenbeck frequency noise with 4,000 trajectories and ideal instantaneous pulses; values carry sampling noise of about ±0.02.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How many pulses does the noise need?",
      setup: "A qubit idles for 20 µs with 50 kHz rms frequency noise. Simulate the coherence (Monte Carlo, 4,000 runs) for noise correlation times of 100 µs and 5 µs, with 0, 1, 4 and 16 CPMG pulses.",
      steps: [
        "Free evolution: coherence ≈ 0 in both cases; the phase spread is far beyond one radian",
        "Slow noise: one echo restores 0.54, four pulses 0.96, sixteen 0.997",
        "Faster noise: one echo gives only 0.02, four pulses 0.50, sixteen 0.95",
      ],
      result: "The faster the noise, the more pulses are needed, because each interval must be short compared with the noise correlation time. This is the time-domain version of the filter picture, and it is how DD is used to measure noise spectra.",
    },
    {
      title: "Pulse errors pile up for the wrong axis",
      setup: "Every π pulse over-rotates by 1%. Compute the fidelity of |+⟩, |+i⟩ and |0⟩ after 100 pulses, for a sequence of X pulses only and for XY4 (X, Y, X, Y repeated).",
      steps: [
        "X-only, |+⟩: fidelity 1.000 (the state lies on the pulse axis)",
        "X-only, |+i⟩ and |0⟩: the excess angle adds up to 100 × 0.01π = π, so the fidelity drops to 0.000",
        "XY4, all three states: fidelity 0.9998 or better",
      ],
      result: "A sequence that looks perfect on one state can destroy another. Because idle qubits in a circuit can be in any state, compilers use XY4-type sequences rather than single-axis trains.",
    },
    {
      title: "Cancelling ZZ crosstalk with one pulse",
      setup: "Two neighbouring qubits have a static ZZ coupling that gives a conditional phase of 2π × 50 kHz × 2 µs = 0.63 rad over a 2 µs idle. Both are in |+⟩. Compare the state fidelity with and without an X echo on one qubit in the middle of the idle, followed by a second X at the end.",
      steps: [
        "No echo: fidelity with |++⟩ is 0.976",
        "Echo on qubit 2: the ZZ term changes sign halfway, so its phase cancels; fidelity 1.000",
        "The echo must be on only one qubit: flipping both leaves ZZ unchanged",
      ],
      result: "DD on one partner suppresses static ZZ crosstalk, a dominant idle error on fixed-frequency transmon chips. Compilers often stagger DD sequences on neighbouring qubits for exactly this reason.",
    },
    {
      title: "Fitting pulses into an idle window",
      setup: "A qubit is idle for 10 µs while others are measured. Single-qubit π pulses take 40 ns. How much of the window do 4 and 16 pulses occupy?",
      steps: [
        "4 pulses: 160 ns, 1.6% of the window",
        "16 pulses: 640 ns, 6.4% of the window",
        "Pulse spacing for 16 pulses: 10 µs / 16 = 625 ns",
      ],
      result: "Even long DD sequences take only a small part of the idle time, so the practical limit is the accumulated pulse error, not the time. With a 10⁻⁴ error per pulse, 16 pulses add about 1.6 × 10⁻³.",
    },
  ],
  practice: [
    { q: "Does DD protect against T1 decay?", a: "No." },
    { q: "CPMG pulse times for N = 2 in a wait T?", a: "T/4 and 3T/4." },
    { q: "Why use XY4 instead of X-only pulses?", a: "Its pulse errors cancel to first order for all input states." },
    { q: "Residual rotation after 50 X pulses with 0.5% over-rotation, on a state off the X axis?", a: "50 × 0.005π = 0.25π." },
    { q: "How do you cancel static ZZ between two qubits with DD?", a: "Apply π pulses to only one of the two qubits." },
    { q: "Which noise is DD good at?", a: "Noise that changes slowly compared with the pulse spacing." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Dictionary: spin echo", href: "/dictionary/spin-echo" },
  ],
  sources: [
    { label: "L. Viola, E. Knill and S. Lloyd, “Dynamical decoupling of open quantum systems”, arXiv:quant-ph/9809071 (DOI 10.1103/PhysRevLett.82.2417)", note: "Opened 13 Dec 2026. Proposes a dynamical method that filters out unwanted system–environment interactions, even when they are not fully known.", href: "https://arxiv.org/abs/quant-ph/9809071" },
    { label: "G. S. Uhrig, “Keeping a quantum bit alive by optimized π-pulse sequences”, arXiv:quant-ph/0609203 (DOI 10.1103/PhysRevLett.98.100504)", note: "Opened 13 Dec 2026. Proposes an optimised π-pulse sequence for dynamical decoupling, building on the CPMG cycle.", href: "https://arxiv.org/abs/quant-ph/0609203" },
    { label: "A. M. Souza, G. A. Álvarez and D. Suter, “Robust dynamical decoupling”, arXiv:1110.6334 (DOI 10.1098/rsta.2011.0355)", note: "Opened 13 Dec 2026. Section III: CPMG protects states along its pulse axis but pulse errors build up quickly for perpendicular states, while XY-4 cancels pulse errors partly for any initial state; Section IV: UDD uses uneven spacings, and the 20-pulse KDD cycle performed best.", href: "https://arxiv.org/abs/1110.6334" },
    { label: "QuantumAtlas simulation", note: "Ornstein–Uhlenbeck Monte Carlo, pulse-error accumulation and ZZ echo computed in NumPy on 9 December 2026. These are simulations, not device data." },
  ],
};
