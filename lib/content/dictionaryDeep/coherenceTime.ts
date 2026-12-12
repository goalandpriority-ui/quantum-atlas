import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const coherenceTime: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Three numbers, three experiments",
      p: [
        "“Coherence time” is used loosely for how long a qubit keeps its quantum information, but in practice it means one of three measured numbers, each from its own experiment. T₁ is the energy-relaxation time: how long an excited qubit takes to fall back to |0⟩. T₂* is the free-induction (Ramsey) dephasing time: how long a superposition keeps a well-defined phase when it is left alone. T₂ (often called T₂-echo or T₂-Hahn) is the dephasing time measured with a refocusing pulse that cancels slow drifts. A datasheet that quotes a single “coherence time” without saying which one is incomplete.",
        "The mechanisms behind decoherence are covered in the decoherence entry. This entry is about how the numbers are measured, how they relate, and how to use them.",
      ],
    },
    {
      h: "The measurement sequences",
      table: {
        head: ["Quantity", "Sequence", "What decays", "Fitted model"],
        rows: [
          ["T₁", "π pulse, wait t, measure", "Probability of finding |1⟩", "P₁(t) = A e^(−t/T₁) + B"],
          ["T₂*", "π/2, wait t, π/2, measure (Ramsey)", "Fringe contrast, often with deliberate detuning", "A e^(−t/T₂*) cos(Δω t + φ) + B"],
          ["T₂ (echo)", "π/2, wait t/2, π, wait t/2, π/2, measure (Hahn echo)", "Echo amplitude", "A e^(−t/T₂) + B (or a Gaussian factor for some noise)"],
          ["T₂ (CPMG)", "π/2, then a train of π pulses, then π/2", "Amplitude after many refocusing pulses", "Depends on the noise spectrum"],
        ],
        caption: "A and B absorb state-preparation and measurement errors, so the decay constant does not depend on readout quality.",
      },
    },
    {
      h: "How the numbers relate",
      p: [
        "Relaxation also destroys phase, so dephasing can never be slower than half the relaxation limit: T₂ ≤ 2T₁. Pure dephasing from other causes is collected in a time T_φ, and the rates add. T₂* is always at most T₂, because the echo removes noise that is slow compared with the sequence, such as a qubit frequency that drifts between repetitions. A large gap between T₂* and T₂ signals low-frequency noise (for example, flux noise in tunable transmons or nuclear-spin noise in spin qubits) that dynamical decoupling can suppress.",
      ],
      formula: [
        "1/T₂ = 1/(2T₁) + 1/T_φ",
        "T₂* ≤ T₂ ≤ 2T₁",
        "Lorentzian linewidth (full width at half maximum):  Δf = 1/(π T₂*)",
      ],
    },
    {
      h: "Pitfalls when reading coherence numbers",
      list: [
        "Best qubit versus median: a chip's best T₁ can be several times its median. Ask for the distribution.",
        "Drift over time: T₁ of a superconducting qubit can fluctuate unpredictably in frequency and time, and Klimov and colleagues showed that two-level-system defects cause the largest fluctuations.",
        "Idle versus operating point: tunable qubits may have long coherence at one frequency and shorter coherence where gates are performed.",
        "Coherence is not gate quality: long T₁ with slow gates can be worse than short T₁ with fast gates. The ratio of coherence time to gate time matters more.",
        "Different platforms use different conventions (for example, trapped-ion and NV papers often quote T₂ under dynamical decoupling, which can be much longer than a bare echo).",
      ],
    },
    {
      h: "Typical orders of magnitude",
      p: [
        "Reported coherence times differ by orders of magnitude between platforms, and between qubits on the same chip. For any number you plan to use, take it from the specific paper or device page, and note whether it is T₁, T₂* or an echo T₂.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reading T₁ from two points",
      setup: "After a π pulse, the excited population is 0.607 at t = 50 µs and 0.368 at t = 100 µs (readout errors already removed).",
      steps: [
        "Ratio: 0.368 / 0.607 = e^(−50 µs/T₁)",
        "ln(0.607/0.368) = 0.5 = 50 µs / T₁",
        "T₁ = 100 µs",
      ],
      result: "In practice one fits 20–50 delay points, but two well-chosen points already fix an exponential with known A and B.",
    },
    {
      title: "Combining relaxation and pure dephasing",
      setup: "A qubit has T₁ = 100 µs and pure dephasing time T_φ = 150 µs.",
      steps: [
        "1/T₂ = 1/200 + 1/150 µs⁻¹",
        "T₂ ≈ 85.7 µs",
        "Check: 85.7 ≤ 2 × 100, as required",
      ],
      result: "Even with no extra dephasing T₂ could reach only 200 µs; the 150 µs dephasing pulls it well below that limit.",
    },
    {
      title: "Linewidth from T₂*",
      setup: "A Ramsey measurement gives T₂* = 30 µs.",
      steps: [
        "Δf = 1/(π × 30 × 10⁻⁶ s) ≈ 10.6 kHz",
      ],
      result: "A spectroscopy scan on this qubit would show a line about 10.6 kHz wide. Spectroscopy and Ramsey measure the same physics from two directions.",
    },
    {
      title: "How much coherence does a circuit use?",
      setup: "T₂ = 85.7 µs. A circuit takes 2 µs from first gate to measurement.",
      steps: [
        "Remaining phase coherence: e^(−2/85.7) ≈ 0.977",
      ],
      result: "About 2.3% of the coherence is lost to idling alone, before any gate errors. This is why compilers try to shorten the critical path and schedule idle qubits carefully.",
    },
  ],
  practice: [
    { q: "Which is longer, T₂* or T₂ (echo)?", a: "T₂ (echo), or equal; the echo removes slow noise." },
    { q: "What is the maximum possible T₂ for a qubit with T₁ = 60 µs?", a: "120 µs." },
    { q: "Which experiment measures T₁?", a: "Excite with a π pulse, wait, measure the remaining excited population." },
    { q: "Why include constants A and B in the fit?", a: "They absorb state-preparation and measurement errors, so the decay constant is not biased by them." },
    { q: "A large gap between T₂* and T₂ suggests what?", a: "Low-frequency noise or slow drift that an echo or dynamical decoupling can cancel." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
  ],
  sources: [
    { label: "E. L. Hahn, “Spin echoes”, Physical Review 80, 580 (1950)", note: "Opened 12 Dec 2026. Abstract page: pulses applied to spins produce spontaneous echo signals at times set by the pulse sequence.", href: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.80.580" },
    { label: "The Nobel Prize in Physics 1989, summary page (nobelprize.org)", note: "Opened 12 Dec 2026. Norman F. Ramsey received half the prize “for the invention of the separated oscillatory fields method and its use in the hydrogen maser and other atomic clocks”.", href: "https://www.nobelprize.org/prizes/physics/1989/summary/" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "P. V. Klimov, J. Kelly, Z. Chen et al., “Fluctuations of energy-relaxation times in superconducting qubits”, arXiv:1809.01043 (Physical Review Letters 121, 090502, 2018)", note: "Opened 12 Dec 2026. T₁ fluctuates unpredictably in frequency and time; two-level-system defects cause the largest fluctuations.", href: "https://arxiv.org/abs/1809.01043" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
