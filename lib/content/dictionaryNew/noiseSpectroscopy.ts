import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const noiseSpectroscopy: DictionaryTerm = {
  slug: "noise-spectroscopy",
  term: "Noise Spectroscopy",
  shortDefinition: "Using the qubit itself as a probe to measure the frequency spectrum of the noise that dephases or relaxes it. Pulse sequences such as CPMG act as tunable filters, so measuring coherence decay under different sequences reveals how much noise there is at each frequency.",
  category: "Hardware & Errors",
  definition: "A qubit loses phase coherence because something in its environment jiggles its frequency: magnetic flux in a superconducting loop, charges on nearby defects, nuclear spins, a fluctuating laser. Knowing only that T2 is, say, 20 µs says nothing about where that noise comes from. Noise spectroscopy asks a more useful question: how strong is the noise at each frequency? The trick is that pulse sequences change which frequencies the qubit is sensitive to. A spin echo cancels very slow noise; a train of N evenly spaced π pulses makes the qubit most sensitive to noise near one particular frequency, set by the pulse spacing. Measuring the decay for many spacings maps out the noise power spectral density. The result tells engineers which mechanism dominates (for example 1/f flux noise) and tells control designers which pulse sequence will protect the qubit best.",
  technicalDefinition: "For weak, Gaussian noise δλ(t) coupling to the qubit frequency with sensitivity ∂ω/∂λ, Bylander et al. (arXiv:1101.4707) write the ensemble-averaged coherence as exp[−χ_N(τ)] with χ_N(τ) = τ² Σ_λ (∂ω/∂λ)² ∫ S_λ(ω) g_N(ω, τ) dω, where S_λ is the noise power spectral density and g_N is a dimensionless filter function set by the N-pulse sequence of total length τ. For 1/f noise S_λ = A_λ/|ω| the decay is Gaussian, χ_N = (Γ_φτ)². The CPMG filter is narrow-band; Bylander et al. used it to reconstruct the flux-qubit noise PSD over 0.2–20 MHz, found a 1/f^α law with α = 0.9 and A_Φ = (0.8 µΦ₀)², and characterised noise at 5.4–21 GHz separately from energy-relaxation rates.",
  analogy: "Finding which instrument in an orchestra is out of tune by listening through a set of narrow band-pass filters. Each filter lets you hear one range of pitches; sweep the filter and you reconstruct the whole spectrum of sounds. In noise spectroscopy, the pulse sequence is the filter and the qubit's coherence is the microphone.",
  useCases: [
    "Identifying the dominant dephasing mechanism, for example 1/f flux noise in superconducting qubits",
    "Choosing a dynamical decoupling sequence and pulse count matched to the measured spectrum",
    "Comparing materials or fabrication changes by their effect on the noise PSD",
    "Providing realistic noise spectra for simulations and error-correction models",
  ],
  relatedTerms: [
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "flux-noise", term: "Flux Noise" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "non-markovian-noise", term: "Non-Markovian Noise" },
  ],
  misconceptions: [
    "A single T2 number is not a spectrum. Ramsey, echo and CPMG times weight the noise spectrum differently, so they can differ greatly for the same qubit.",
    "More π pulses do not help forever. Bylander et al. saw improvement up to about 200 pulses, after which pulse errors began to limit the gain.",
    "Decoupling cannot beat energy relaxation. Bylander et al.'s CPMG times approached 2T1, the limit set by T1, because echoes refocus dephasing but not energy loss.",
    "The filter is not a perfect delta function. For one π pulse (Hahn echo) the filter peak sits noticeably above 1/(2τ); see the worked example.",
  ],
  comparison: [
    "CPMG vs CP: both use N equally spaced π pulses, but CPMG rotates the π pulses 90° from the first π/2 pulse. Bylander et al. found CPMG dramatically better than CP, because CP's pulse errors accumulate while CPMG's are corrected to higher order.",
    "CPMG vs UDD: Uhrig decoupling uses non-uniform spacing. On Bylander et al.'s qubit CPMG performed about 5% better than UDD, consistent with a soft high-frequency cut-off of the 1/f spectrum.",
    "Dephasing spectroscopy vs relaxation spectroscopy: pulse sequences probe low-frequency noise (here MHz); T1 measurements at different qubit frequencies probe noise near the qubit frequency (here GHz).",
    "Noise spectroscopy vs noise mitigation: dynamical decoupling uses the same sequences to suppress noise; spectroscopy uses them to measure it.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Qubit (Bylander et al.)", value: "Superconducting flux qubit, T1 = 12 µs" },
    { label: "CPMG result", value: "Up to 200 π pulses; 50-fold T2 improvement over Ramsey; T2CPMG = 23 µs ≈ 2T1" },
    { label: "Measured spectrum", value: "1/f^α, α = 0.9, A_Φ = (0.8 µΦ₀)², over 0.2–20 MHz" },
    { label: "High-frequency band", value: "5.4–21 GHz from energy-relaxation measurements" },
    { label: "Filter peak (CPMG, N pulses, length τ)", value: "Near N/(2τ) for N ≥ 4 (QuantumAtlas simulation)" },
  ],
  article: [
    {
      h: "Coherence as a filtered integral of the noise",
      p: [
        "Bylander et al. start from the standard Bloch–Redfield picture: energy relaxation at rate Γ₁ and transverse decay at Γ₂ = Γ₁/2 + Γ_φ, where Γ_φ is pure dephasing. Energy relaxation can only be reduced by reducing the noise or the qubit's sensitivity to it. Dephasing, they point out, is in principle reversible and can be refocused with control pulses.",
        "If the noise is weak and Gaussian, the phase picked up during a sequence of length τ is a weighted integral of the noise, and the coherence decays as exp[−χ_N(τ)]. The weighting is the filter function g_N(ω, τ), fixed by when the π pulses occur. Each π pulse flips the sign with which subsequent noise adds to the phase, so the qubit effectively multiplies the noise by a ±1 square wave. Noise that oscillates in step with that square wave adds up; noise that is much slower or much faster averages out.",
      ],
      formula: [
        "⟨e^(iδφ)⟩ = exp[−χ_N(τ)],   χ_N(τ) = τ² Σ_λ (∂ω/∂λ)² ∫ S_λ(ω) g_N(ω, τ) dω",
        "For S_λ(ω) = A_λ/|ω|:   χ_N(τ) = (Γ_φ τ)²   (Gaussian decay)",
      ],
    },
    {
      h: "Turning the filter into a spectrometer",
      p: [
        "For the CPMG sequence the filter is narrow and centred near N/(2τ), so measuring χ for many combinations of N and τ samples the noise at many frequencies. Bylander et al. did this on a flux qubit and recursively extracted the noise PSD between 0.2 and 20 MHz. It was better described by a 1/f^α law with α = 0.9 than by pure 1/f, with amplitude A_Φ = (0.8 µΦ₀)². They confirmed the spectrum over a similar range with an independent method based on the decay of driven Rabi oscillations, and found that extrapolating the low-frequency line to the qubit's transition frequency came within a factor of two of the noise extracted from relaxation measurements.",
        "For the GHz range they used a different probe: the energy-relaxation rate at each qubit frequency is set by the noise at that frequency, so tuning the qubit and measuring T1 gave the spectrum from 5.4 to 21 GHz.",
      ],
      table: {
        head: ["Sequence", "What Bylander et al. observed"],
        rows: [
          ["Ramsey (no π pulse)", "Baseline dephasing; sensitive to the lowest-frequency noise"],
          ["Hahn echo (N = 1)", "T2,E = 23 µs at the flux-insensitive bias point"],
          ["CPMG, up to N ≈ 200", "50-fold improvement over Ramsey T2; T2CPMG ≈ 2T1"],
          ["CPMG, beyond N ≈ 200", "Pulse errors begin to limit the gain"],
          ["UDD vs CPMG", "CPMG about 5% better"],
          ["CP vs CPMG", "CPMG dramatically better (pulse-error robustness)"],
        ],
        caption: "From Bylander et al., arXiv:1101.4707.",
      },
    },
    {
      h: "Why the spectrum matters",
      p: [
        "A measured spectrum turns 'the qubit dephases' into a design input. A 1/f spectrum means most of the noise power is at low frequency, so echo and CPMG sequences are effective, and adding pulses keeps helping until pulse errors or T1 take over. A spectrum with a strong peak at some frequency would instead call for avoiding pulse spacings that line the filter up with that peak. The same spectrum feeds simulations: rather than assuming white noise, a model can use the measured S(ω) and the filter function of the actual circuit.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Where does the CPMG filter peak?",
      setup: "Simulate the filter |∫ s(t)e^(iωt) dt|² for CPMG sequences of total length τ = 10 µs with N = 1, 4, 10 and 20 π pulses at times (k − ½)τ/N, where s(t) is the ±1 switching function. Find the peak frequency and compare with N/(2τ).",
      steps: [
        "N = 1: peak at 0.074 MHz; N/(2τ) = 0.05 MHz.",
        "N = 4: peak at 0.208 MHz; N/(2τ) = 0.20 MHz.",
        "N = 10: peak at 0.503 MHz; N/(2τ) = 0.50 MHz.",
        "N = 20: peak at 1.002 MHz; N/(2τ) = 1.00 MHz.",
      ],
      result: "With a few pulses or more, the filter peaks very close to N/(2τ), so choosing N and τ selects the frequency being probed. With a single echo the peak is noticeably higher and broader. QuantumAtlas simulation (NumPy), not a reproduction of Bylander et al.'s numerical filter.",
    },
    {
      title: "How much does CPMG suppress 1/f dephasing?",
      setup: "Using the same filter, integrate a 1/f spectrum S(ω) = A/ω (arbitrary A) from 100 Hz to 100 MHz for τ = 10 µs and N = 1, 10, 50. Compare the dephasing exponents χ.",
      steps: [
        "N = 1: χ = 6.9 × 10⁻¹¹ (relative units).",
        "N = 10: χ = 8.4 × 10⁻¹² — 8.3 times smaller.",
        "N = 50: χ = 1.7 × 10⁻¹² — 41 times smaller than N = 1.",
      ],
      result: "Moving the filter to higher frequency, where 1/f noise is weaker, keeps reducing dephasing as N grows, although more slowly than N itself. Because χ = (Γ_φτ)² for 1/f noise, a factor of 41 in χ is a factor of about 6.4 in Γ_φ. With ideal pulses and no T1 limit this continues; real experiments, like Bylander et al.'s, hit pulse errors and the 2T1 ceiling. QuantumAtlas simulation with an illustrative spectrum.",
    },
    {
      title: "Reading the 2T1 ceiling",
      setup: "Bylander et al. report T1 = 12 µs and T2CPMG = 23 µs. Use Γ₂ = Γ₁/2 + Γ_φ to estimate the remaining pure-dephasing time.",
      steps: [
        "Γ₁/2 = 1/(24 µs) = 0.0417 µs⁻¹.",
        "Γ₂ = 1/(23 µs) = 0.0435 µs⁻¹.",
        "Γ_φ ≈ 0.0018 µs⁻¹ → T_φ ≈ 550 µs if treated as exponential.",
      ],
      result: "The leftover dephasing is tiny compared with relaxation, so T2 is almost entirely T1-limited. The paper itself fits Gaussian pure-dephasing times in apparent excess of 100 µs; this simple exponential subtraction is only a rough consistency check. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why can dephasing be refocused but energy relaxation cannot?", a: "Dephasing is a random but reversible phase; a π pulse reverses how later noise adds, cancelling slow contributions. Energy relaxation is an irreversible exchange of energy with the environment." },
    { q: "For a CPMG sequence of length 20 µs with 10 pulses, roughly which noise frequency is probed?", a: "N/(2τ) = 10/(40 µs) = 0.25 MHz." },
    { q: "What spectrum did Bylander et al. find between 0.2 and 20 MHz?", a: "1/f^α with α = 0.9 and amplitude A_Φ = (0.8 µΦ₀)²." },
    { q: "Why did T2CPMG stop near 23 µs?", a: "It approached 2T1 = 24 µs, the limit set by energy relaxation, which decoupling cannot remove." },
    { q: "How did Bylander et al. probe noise in the GHz range?", a: "By measuring the energy-relaxation rate as the qubit frequency was tuned, which samples the noise at 5.4–21 GHz." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Measuring T1 and T2 experiments (guide)", href: "/quantum-noise-lab/measuring-t1-and-t2-experiments" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
  ],
  sources: [
    { label: "J. Bylander et al., “Dynamical decoupling and noise spectroscopy with a superconducting flux qubit”, arXiv:1101.4707", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the filter-function formula, the Gaussian decay for 1/f noise, T1 = 12 µs, up to 200 CPMG pulses, the 50-fold improvement, T2CPMG = 23 µs ≈ 2T1, the 0.2–20 MHz and 5.4–21 GHz spectra, α = 0.9 and A_Φ, and the CP/CPMG/UDD comparison.", href: "https://arxiv.org/abs/1101.4707" },
    { label: "QuantumAtlas calculation", note: "CPMG filter peaks, 1/f dephasing exponents and the Γ₂ subtraction computed with NumPy on 9 December 2026. The 1/f amplitude and sequence lengths are illustrative." },
  ],
};
