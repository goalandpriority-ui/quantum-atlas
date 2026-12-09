import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fluxNoise: DictionaryTerm = {
  slug: "flux-noise",
  term: "Flux Noise",
  shortDefinition: "Slow, random fluctuations of the magnetic flux threading a superconducting loop. Any qubit whose frequency depends on flux, such as a flux qubit, fluxonium or a tunable transmon with a SQUID, sees these fluctuations as frequency jitter, which causes dephasing.",
  category: "Hardware & Errors",
  definition: "Many superconducting qubits contain a loop, and the qubit frequency depends on the magnetic flux through that loop. This is useful: an external coil or on-chip line can tune the frequency. It also means that anything which changes the flux by a tiny amount shifts the frequency. Experiments on SQUIDs and qubits find a flux noise whose power spectral density rises at low frequency roughly as 1/f, and whose size is around a micro-flux-quantum per square-root hertz at 1 Hz. The leading explanation is unpaired magnetic moments on the surfaces of the superconducting films, which flip slowly and add up to a fluctuating flux. Because the noise is concentrated at low frequencies, it mostly causes dephasing rather than energy loss: the qubit's phase drifts during an experiment. Three counter-measures are common: operate at a flux sweet spot where the frequency is first-order insensitive to flux, use echo and dynamical-decoupling sequences that cancel slow drifts, and reduce the surface spins themselves by cleaner surfaces and vacuum.",
  technicalDefinition: "Write the flux noise as a power spectral density S_Φ(f) ≈ A_Φ/f^γ with γ ≈ 1. A qubit with transition frequency ω₀₁(Φ) has first-order sensitivity D_Φ = ∂ω₀₁/∂Φ. For Gaussian noise, the accumulated phase variance during a free evolution of length t is ⟨δφ²⟩ = D_Φ² ∫ S_Φ(f) |F(f,t)|² df, where F is the filter function of the pulse sequence, and coherence decays as exp(−⟨δφ²⟩/2). For 1/f noise the Ramsey filter picks up all frequencies down to the inverse of the total measurement time, giving a Gaussian-like decay whose rate depends logarithmically on that cut-off. A Hahn echo suppresses frequencies well below 1/t. Yoshihara et al. (PRL 97, 167001, 2006) found Gaussian echo decay in flux qubits, inferred a spectral density of about (10⁻⁶ Φ₀)²/Hz at 1 Hz, and gave the echo dephasing rate for S_Φ(ω) = A/|ω| as Γ_φE = √(A ln 2) |∂E₀₁/∂Φ|/ħ. At a sweet spot D_Φ = 0, the first-order effect vanishes and a smaller second-order term remains.",
  analogy: "A radio tuned by a knob that someone keeps brushing very lightly. Every brush shifts the station a little. Most brushes are slow, so if you listen for a short while the station seems fine, but over a long recording it drifts. Turning the knob to a spot where it has a flat stop, where small brushes do not change the station, is the sweet spot. Briefly retuning halfway through a recording to undo the drift is the echo.",
  useCases: [
    "Predicting dephasing of flux-tunable transmons away from their maximum frequency",
    "Choosing operating points of flux qubits and fluxonium at the half-flux-quantum sweet spot",
    "Measuring the noise spectrum with dynamical-decoupling filter functions",
    "Evaluating surface treatments and vacuum improvements by their effect on spin susceptibility and flux noise",
    "Budgeting dephasing during flux-pulsed two-qubit gates that leave the sweet spot",
  ],
  relatedTerms: [
    { slug: "squid", term: "SQUID" },
    { slug: "flux-qubit", term: "Flux Qubit" },
    { slug: "fluxonium", term: "Fluxonium" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "tunable-coupler", term: "Tunable Coupler" },
  ],
  misconceptions: [
    "Flux noise does not come mainly from the lab's magnetic environment. Shielding removes external fields, but the 1/f noise seen in qubits is attributed to spins on the device's own surfaces (Koch, DiVincenzo and Clarke; Kumar et al.).",
    "A sweet spot does not make a qubit immune. It cancels the first-order sensitivity only; second-order sensitivity and other noise sources remain, and gates that move away from the sweet spot are exposed again.",
    "Flux noise is not white. Its 1/f shape means slow fluctuations dominate, which is why echo sequences help so much and why the Ramsey decay depends on how long the whole measurement lasts.",
    "A fixed-frequency transmon has no loop and is not first-order sensitive to flux noise. A tunable transmon with a SQUID is.",
  ],
  comparison: [
    "Charge noise affects qubits through their sensitivity to offset charge on an island; the transmon suppresses it by design, but flux-tunable qubits trade some of that advantage for flux sensitivity.",
    "Critical-current noise in the junction is a third low-frequency source.",
    "Thermal photon noise in readout resonators also dephases qubits but is set by the resonator's temperature and linewidth, not by surface spins.",
    "Among the three platforms, fixed-frequency transmons avoid flux noise entirely, tunable transmons see it away from the top of their tuning curve, and flux qubits and fluxonium see it everywhere except near half a flux quantum.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Spectral shape", value: "1/f^γ with γ ~ 1 over 13 orders of magnitude in frequency (Kumar et al. abstract)" },
    { label: "Typical size", value: "About (10⁻⁶ Φ₀)²/Hz at 1 Hz in flux qubits; (1.1–2.0) × 10⁻⁶ Φ₀ per √Hz in three other samples (Yoshihara et al.)" },
    { label: "Proposed origin", value: "Electron spins in surface defect states, density 5 × 10¹⁷ m⁻² in the model (Koch, DiVincenzo, Clarke)" },
    { label: "Dominant contributor in films studied", value: "Adsorbed molecular O₂ (Kumar et al.)" },
    { label: "Reduction shown", value: "Flux-noise PSD down by more than 5×, spin susceptibility by more than 10× (Kumar et al.)" },
    { label: "Echo vs Ramsey", value: "Ratio of free-induction to echo dephasing rates 4.5–7.5 (Yoshihara et al.)" },
    { label: "Dynamical decoupling", value: "50-fold T₂ gain with CPMG up to about 200 π pulses (Bylander et al.)" },
  ],
  article: [
    {
      h: "How flux noise turns into dephasing",
      p: [
        "A qubit frequency that depends on flux has a slope D_Φ = ∂f₀₁/∂Φ, conveniently written in MHz per milli-flux-quantum (MHz/mΦ₀). A flux error δΦ shifts the frequency by D_Φ δΦ, and over a free-evolution time t the qubit picks up an extra phase 2π D_Φ ∫δΦ dt. Averaging over the random noise turns that phase into decay of the off-diagonal density-matrix element.",
        "With 1/f noise, slow fluctuations carry most of the power. During one Ramsey shot the flux is nearly constant, but it differs from shot to shot across the minutes or hours of the experiment. The result is a decay that looks Gaussian in time rather than exponential, and whose time constant depends weakly on how long the full dataset took. An echo pulse in the middle flips the sign of the accumulated phase, so any flux offset that stayed constant over the shot cancels. Only noise at frequencies around 1/t and above remains.",
      ],
      formula: ["δf₀₁ = (∂f₀₁/∂Φ) · δΦ", "⟨δφ²(t)⟩ = (2π D_Φ)² ∫ S_Φ(f) |F(f,t)|² df,   coherence ∝ exp(−⟨δφ²⟩/2)", "Ramsey: |F|² = sin²(πft)/(πf)²;   Hahn echo: |F|² = sin⁴(πft/2)/(πf/2)²"],
    },
    {
      h: "What experiments found",
      p: [
        "Yoshihara et al. (2006) studied flux qubits away from their optimal bias. The echo signal decayed as a Gaussian, the signature expected for 1/f noise, and the inferred flux-noise spectral density was about (10⁻⁶ Φ₀)²/Hz at 1 Hz, with three other samples giving (1.1–2.0) × 10⁻⁶ Φ₀. The ratio of free-induction to echo dephasing rates was between 4.5 and 7.5 for all samples, consistent with the value of about 5 expected for 1/f noise with an infrared cut-off near 1 Hz. At the optimal bias the flux qubit's coherence was instead limited by energy relaxation.",
        "Bylander et al. (Nature Physics 7, 565, 2011) used the filtering property of multi-pulse sequences on a flux qubit with T₁ = 12 µs. At the bias where the qubit is insensitive to flux, the echo time reached 23 µs, about 2T₁. At a flux-sensitive bias of 0.4 mΦ₀, a CPMG sequence of up to about 200 π pulses gave a 50-fold enhancement of T₂ over the Ramsey value and well over 100-fold for the Gaussian pure-dephasing time. CPMG performed about 5% better than UDD and much better than CP. By varying the pulse spacing they used the qubit as a spectrometer for the 1/f noise.",
      ],
    },
    {
      h: "Where the noise comes from",
      p: [
        "Koch, DiVincenzo and Clarke (2007) proposed that the noise comes from the magnetic moments of electrons trapped in defect states, with a wide distribution of trapping times. Their simulations used randomly oriented defects at a density of 5 × 10¹⁷ m⁻² and gave 1/f noise of the size seen in experiments. That density is 5 × 10⁵ spins per square micrometre of surface.",
        "Kumar et al. (Phys. Rev. Applied 6, 041001, 2016) found that adsorbed molecular oxygen is the dominant contributor to the surface magnetism of the superconducting films they studied. Surface treatment or a better vacuum reduced the static spin susceptibility by more than an order of magnitude and the 1/f flux-noise power by more than a factor of 5. A factor of 5 in power is a factor of √5 ≈ 2.2 in noise amplitude; since the echo dephasing rate in the Yoshihara formula scales with √A, the echo time would grow by the same factor of about 2.2.",
      ],
    },
    {
      h: "A QuantumAtlas calculation of dephasing times",
      p: [
        "The table is a QuantumAtlas calculation, not a measurement. It assumes a one-sided flux-noise spectrum S_Φ(f) = A/f with √A = 1 µΦ₀ at 1 Hz, integrates the filter functions above numerically from 10⁻⁴ Hz (about a three-hour experiment) to 1 GHz, and reports the time at which coherence falls to 1/e. The slopes are illustrative; a tunable transmon partway down its tuning curve might sit near the lower end, a flux qubit a little away from its optimal point near the upper end.",
      ],
      table: {
        head: ["Flux slope (MHz/mΦ₀)", "Ramsey 1/e time", "Echo 1/e time", "Echo / Ramsey"],
        rows: [
          ["1", "52.8 µs", "270 µs", "5.1"],
          ["10", "4.97 µs", "27 µs", "5.4"],
          ["100", "0.47 µs", "2.7 µs", "5.7"],
          ["1000", "0.045 µs", "0.27 µs", "6.0"],
        ],
        caption: "QuantumAtlas calculation with NumPy, 9 December 2026. The echo time scales exactly as 1/slope; the Ramsey time is slightly shorter than 1/slope scaling suggests because its low-frequency cut-off matters more at long times. The echo/Ramsey ratios fall within the 4.5–7.5 range Yoshihara et al. measured.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Frequency jitter from a micro-flux-quantum",
      setup: "A tunable transmon sits where its slope is 10 MHz/mΦ₀. How much does the frequency shift for a flux change of 1 µΦ₀ and of 3 µΦ₀?",
      steps: [
        "1 µΦ₀ = 10⁻³ mΦ₀. Shift = 10 MHz/mΦ₀ × 10⁻³ mΦ₀ = 10 kHz.",
        "3 µΦ₀ gives 30 kHz.",
        "For 1/f noise with √A = 1 µΦ₀ at 1 Hz, the rms flux between 10⁻⁴ Hz and 1 Hz is √(A ln 10⁴) = 3.0 µΦ₀.",
      ],
      result: "Slow flux wander of a few µΦ₀ moves this qubit by tens of kHz. Over 5 µs a 30 kHz offset gives a phase of 2π × 30 kHz × 5 µs ≈ 0.94 rad, which matches the scale of the 5 µs Ramsey time in the table.",
    },
    {
      title: "Why the echo helps by about five times",
      setup: "Compare the Ramsey and echo filter functions for t = 5 µs and a noise component at 1 Hz.",
      steps: [
        "Ramsey: |F|² = sin²(πft)/(πf)². With πft = 1.57 × 10⁻⁵ ≪ 1, |F|² ≈ t² = 2.5 × 10⁻¹¹ s².",
        "Echo: |F|² = sin⁴(πft/2)/(πf/2)² ≈ (πf/2)² t⁴ = 2.47 × 6.25 × 10⁻²² ≈ 1.5 × 10⁻²¹ s², about 10¹⁰ times smaller.",
        "Low-frequency components therefore drop out of the echo. Only components near 1/t (hundreds of kHz) and above still contribute, and for 1/f noise these carry far less power.",
      ],
      result: "In the full numerical integral this suppression shows up as echo times about 5–6 times the Ramsey time for the same noise.",
    },
    {
      title: "What a 5× quieter surface buys",
      setup: "Kumar et al. report reducing the flux-noise power by more than a factor of 5. A qubit at 10 MHz/mΦ₀ had an echo time of 27 µs in the QuantumAtlas model. Estimate the new echo time.",
      steps: [
        "Echo dephasing rate scales as √A × slope (Yoshihara et al.).",
        "A drops by 5, so √A drops by √5 = 2.24.",
        "New echo time ≈ 27 µs × 2.24 = 60 µs (if flux noise is the only dephasing source).",
      ],
      result: "About 60 µs; in practice T₁ and other noise would cap the improvement.",
    },
    {
      title: "Reading Bylander's numbers",
      setup: "Bylander et al. report T₁ = 12 µs and a CPMG T₂ of 23 µs at the flux-insensitive point. What does T₂ ≈ 2T₁ mean?",
      steps: [
        "1/T₂ = 1/(2T₁) + 1/T_φ.",
        "With T₁ = 12 µs, 1/(2T₁) = 1/24 µs⁻¹.",
        "T₂ = 23 µs is very close to 24 µs, so 1/T_φ is small: T_φ would be several hundred µs or more.",
      ],
      result: "Dephasing has been pushed so far down that energy relaxation sets the coherence limit; further gains need a longer T₁.",
    },
  ],
  practice: [
    { q: "Why does a flux-tunable transmon at its maximum frequency suffer little first-order flux-noise dephasing?", a: "At the maximum, ∂f₀₁/∂Φ = 0, so small flux changes shift the frequency only to second order. This is its sweet spot." },
    { q: "A qubit's slope triples. By what factor does the echo time from 1/f flux noise change?", a: "The echo rate is proportional to the slope, so the echo time falls by a factor of 3." },
    { q: "What is the evidence that flux noise is 1/f-like rather than white in Yoshihara et al.?", a: "The echo decay was Gaussian, and the free-induction to echo rate ratio was 4.5–7.5, as expected for 1/f noise; white noise gives exponential decay and no echo gain." },
    { q: "Name the defect density in the Koch–DiVincenzo–Clarke model and convert it to spins per µm².", a: "5 × 10¹⁷ m⁻², which is 5 × 10⁵ per µm²." },
    { q: "In Bylander et al., why did adding more than about 200 π pulses stop helping?", a: "Pulse errors began to limit the CPMG efficiency." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Dictionary: SQUID", href: "/dictionary/squid" },
  ],
  sources: [
    { label: "F. Yoshihara, K. Harrabi, A. O. Niskanen, Y. Nakamura and J. S. Tsai, “Decoherence of flux qubits due to 1/f flux noise”, Phys. Rev. Lett. 97, 167001 (2006)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the (10⁻⁶ Φ₀)²/Hz level, Gaussian echo decay, the Γ_φE formula and the 4.5–7.5 ratio.", href: "https://arxiv.org/abs/cond-mat/0606481" },
    { label: "J. Bylander et al., “Dynamical decoupling and noise spectroscopy with a superconducting flux qubit” (arXiv title), Nature Physics 7, 565 (2011)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of T₁ = 12 µs, T₂ = 23 µs, the 50-fold CPMG gain, the 0.4 mΦ₀ bias and the CPMG/UDD/CP comparison.", href: "https://arxiv.org/abs/1101.4707" },
    { label: "R. H. Koch, D. P. DiVincenzo and J. Clarke, “Model for 1/f flux noise in SQUIDs and qubits”, Phys. Rev. Lett. 98, 267003 (2007)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/cond-mat/0702025" },
    { label: "P. Kumar et al., “Origin and suppression of 1/f magnetic flux noise”, Phys. Rev. Applied 6, 041001 (2016)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1604.00877" },
    { label: "QuantumAtlas calculation", note: "Filter-function integrals for Ramsey and echo decay computed with NumPy on 9 December 2026; flux slopes and noise level are illustrative." },
  ],
};
