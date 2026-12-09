import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const purcellFilter: DictionaryTerm = {
  slug: "purcell-filter",
  term: "Purcell Filter",
  shortDefinition: "A microwave filter placed between a qubit's readout resonator and the output line that lets signals at the resonator frequency pass but blocks signals at the qubit frequency, so the qubit cannot easily lose its energy through the readout path while measurement stays fast.",
  category: "Hardware & Errors",
  definition: "A readout resonator has to leak its photons into the output line quickly, otherwise measurement is slow. But the qubit is coupled to that resonator, and a little of the qubit's excitation lives in the resonator too. Whatever leaks the photons out also leaks the qubit's energy out. This route to decay is called the Purcell effect, after the physicist who described how a cavity changes an emitter's decay rate. Without countermeasures, making readout faster directly shortens T₁. A Purcell filter breaks this link. It is a second resonant element, or a filter structure, in the output path that is transparent at the readout frequency and reflective at the qubit frequency. Readout photons still escape at their full rate, while a photon at the qubit frequency is mostly turned back. Filters come in two main types: notch filters that block a band around the qubit frequency, and bandpass filters that only pass a band around the readout frequencies. Bandpass filters protect qubits at almost any frequency outside the passband and can serve several readout resonators at once, which suits multiplexed readout.",
  technicalDefinition: "Without a filter, the qubit's Purcell decay rate through a resonator of linewidth κ is γ_κ ≈ (g/Δ)²κ. Sete, Martinis and Korotkov (Phys. Rev. A 92, 012325, 2015) analyse the bandpass filter used by Jeffrey et al.: a filter resonator of frequency ω_f and linewidth κ_f (quality factor Q_f = ω_f/κ_f ≈ 30) coupled with strength G to the readout resonator. The readout resonator's effective decay rate seen at drive frequency ω is κ_eff(ω) = (4|G|²/κ_f) / [1 + (2(ω − ω_f)/κ_f)²]. Measurement is governed by κ_r = κ_eff(ω_r), while the qubit sees κ_q = κ_eff(ω_q). The Purcell rate is therefore suppressed by F = κ_q/κ_r = [1 + (2(ω_r − ω_f)/κ_f)²] / [1 + (2(ω_q − ω_f)/κ_f)²], which is ≪ 1 when the qubit is detuned from the filter by many filter linewidths. For typical parameters the authors find up to two orders of magnitude of suppression at unchanged measurement rate, and further suppression under a strong measurement drive.",
  analogy: "A kitchen extractor fan with a one-way flap. You want smoke (readout photons) out fast, so the fan is strong. But the fan would also suck the warm air out of the house (the qubit's energy). The flap is shaped so smoke passes and warm air does not. You keep the strong fan and the warm house.",
  useCases: [
    "Fast readout without Purcell-limited T₁",
    "Multiplexed readout of several qubits through one shared filter",
    "Protecting flux-tunable qubits over a wide frequency range",
    "Fast qubit reset by deliberately moving a qubit into the filter's passband",
  ],
  relatedTerms: [
    { slug: "readout-resonator", term: "Readout Resonator" },
    { slug: "dispersive-readout", term: "Dispersive Readout" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "transmon", term: "Transmon" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
  ],
  misconceptions: [
    "A Purcell filter does not slow readout. A good design keeps the resonator's decay rate at the readout frequency unchanged.",
    "It does not remove every decay channel. It only blocks emission through the readout path; dielectric loss, quasiparticles and other channels remain.",
    "It is not only a passive add-on. Reed et al. used the same physics to switch a qubit's lifetime by a factor of 50 and reset it fast.",
    "A notch filter and a bandpass filter are not interchangeable. A notch protects one frequency band; a bandpass protects everything outside its passband.",
  ],
  comparison: [
    "No filter: T₁ limit (Δ/g)²/κ; faster readout means shorter T₁.",
    "Notch (band-stop) filter: blocks a band around the qubit frequency; protection only while the qubit stays in that band.",
    "Bandpass filter: passes only the readout band; protects qubits at most frequencies and allows multiplexing.",
    "Individual versus shared filters: one filter per resonator (Heinsoo et al.) reduces cross-driving of neighbours; one shared filter (Jeffrey et al.) saves space.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Purcell rate without filter", value: "γ_κ ≈ (g/Δ)² κ" },
    { label: "Suppression factor (bandpass)", value: "F = [1 + (2(ω_r − ω_f)/κ_f)²] / [1 + (2(ω_q − ω_f)/κ_f)²]" },
    { label: "Notch filter result (Reed et al. 2010)", value: "Factor of 50 in-situ control of lifetime; reset with 99.9% fidelity in 120 ns" },
    { label: "Bandpass filter (Jeffrey et al. 2014)", value: "Q_f ≈ 30, bandwidth 0.22 GHz; fastest qubit 99.8% in 140 ns" },
    { label: "Predicted suppression (Sete et al. 2015)", value: "Up to two orders of magnitude at unchanged measurement rate" },
  ],
  article: [
    {
      h: "Why fast readout and long T₁ conflict",
      p: [
        "The dressed qubit state is mostly the bare qubit plus a small admixture, of weight (g/Δ)², of a photon in the resonator. That photon part decays at the resonator's rate κ, so the qubit inherits a decay rate (g/Δ)²κ. Readout speed scales with κ, so doubling κ halves the Purcell-limited T₁. Blais et al.'s review describes the Purcell rate this way and notes that adding a filter at the resonator's output avoids the trade-off to a large extent.",
        "Sete, Martinis and Korotkov state the general idea of a Purcell filter as impeding the propagation of a photon at the qubit frequency compared with the microwave field at the resonator frequency used for measurement. Their paper summarises two earlier designs. A notch filter detuned 1.7 GHz from the resonator reduced the Purcell rate by a factor of 50 when the qubit sat in the rejection band (Reed et al.). A bandpass filter with Q_f ≈ 30 and 0.22 GHz bandwidth near the resonator frequency allowed measurement within 140 ns with state fidelities of 98.7% and 99.3% (Jeffrey et al.). They point out the bandpass filter's main advantage: strong protection for qubits at practically any frequency except near the filter, which allows frequency-tuned gates and multiplexed readout of several resonators placed inside the passband.",
      ],
      formula: [
        "γ_κ ≈ (g/Δ)² κ",
        "κ_eff(ω) = (4|G|²/κ_f) / [1 + (2(ω − ω_f)/κ_f)²]",
        "F = κ_eff(ω_q) / κ_eff(ω_r)",
      ],
    },
    {
      h: "Suppression against qubit–filter detuning",
      p: [
        "With the readout resonator at the filter's centre (ω_r = ω_f), the suppression factor reduces to F = 1 / [1 + (2(ω_q − ω_f)/κ_f)²]. The table evaluates it for a filter with κ_f/2π = 0.22 GHz, the bandwidth quoted for the Jeffrey et al. design, as the qubit sits further from the filter. Under this simple Lorentzian model, the suppression grows as the square of the detuning: about 22 times at 0.5 GHz, 84 at 1 GHz and 332 at 2 GHz. Sete et al.'s full analysis gives up to two orders of magnitude for typical parameters, consistent with the 1–1.5 GHz rows.",
      ],
      table: {
        head: ["|ω_q − ω_f|/2π", "F = κ_q/κ_r", "Suppression 1/F"],
        rows: [
          ["0.5 GHz", "0.046", "22×"],
          ["1.0 GHz", "0.012", "84×"],
          ["1.5 GHz", "0.0053", "187×"],
          ["2.0 GHz", "0.0030", "332×"],
        ],
        caption: "Computed for this page from Sete et al.'s Eq. (12) with ω_r = ω_f and κ_f/2π = 0.22 GHz. Real filters deviate from a single Lorentzian far from resonance.",
      },
    },
    {
      h: "Filters in practice",
      p: [
        "Reed et al. (Appl. Phys. Lett. 96, 203110, 2010) presented a circuit design that, in their words, effectively eliminates spontaneous emission due to the Purcell effect while keeping strong coupling to a low-Q cavity. Measured relaxation times matched a circuit model over a wide frequency range. By moving the qubit's frequency with nanosecond flux pulses into and out of the protected band, they controlled its lifetime in situ over a factor of 50 and reset it with 99.9% fidelity in 120 ns.",
        "Heinsoo et al. (2018) gave each of five readout resonators its own Purcell filter on a shared 1.2 GHz channel, to suppress off-resonant driving of neighbouring resonators. Swiadek et al. (2024) used a dedicated filter per resonator and found that the readout mode hybridises with its filter, which they used to double the effective linewidth and nearly quadruple the SNR at low drive strength.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Purcell-limited T₁ with and without a filter",
      setup: "A transmon is 1.5 GHz below its readout resonator with g/2π = 100 MHz, and the resonator decays at κ/2π = 10 MHz. Find the Purcell-limited T₁ without a filter, then with a bandpass filter (κ_f/2π = 0.22 GHz) centred on the resonator.",
      steps: [
        "(g/Δ)² = (0.1/1.5)² = 4.44 × 10⁻³",
        "γ_κ = 4.44 × 10⁻³ × 2π × 10 MHz = 2.79 × 10⁵ s⁻¹, so T₁ = 3.6 µs",
        "F at 1.5 GHz detuning = 1/[1 + (3/0.22)²] = 0.0053",
        "With filter: T₁ = 3.6 µs / 0.0053 ≈ 670 µs",
      ],
      result: "A 10 MHz readout resonator would cap T₁ at 3.6 µs on its own. The filter lifts the cap to roughly 0.7 ms, so other loss channels dominate again. (Illustrative parameters, simple model.)",
    },
    {
      title: "Bandwidth from quality factor",
      setup: "Sete et al. quote Q_f ≈ 30 and a bandwidth of 0.22 GHz for the Jeffrey et al. filter. What centre frequency does that imply?",
      steps: [
        "Q_f = ω_f / κ_f, so f_f = Q_f × bandwidth",
        "f_f ≈ 30 × 0.22 GHz = 6.6 GHz",
      ],
      result: "A filter near 6.6 GHz with a 220 MHz passband: wide enough to hold several readout resonators, narrow enough to block qubits a gigahertz away.",
    },
    {
      title: "Trading the gain for speed",
      setup: "Suppose a design accepts a Purcell-limited T₁ of 500 µs. With the qubit 1 GHz from the filter centre (F = 0.012), how much larger can κ be than without a filter?",
      steps: [
        "Without filter, T₁ = 1/((g/Δ)²κ); with filter, T₁ = 1/((g/Δ)²κF)",
        "For the same T₁, κ can grow by 1/F = 84",
      ],
      result: "The filter's suppression factor can be spent either on longer T₁ or on a faster, wider resonator. In practice designers spend part of it on each.",
    },
    {
      title: "Reset by detuning into the passband",
      setup: "Reed et al. reset a qubit with 99.9% fidelity in 120 ns. If reset is modelled as exponential decay at rate Γ, what Γ is needed, and what T₁ does that correspond to while the qubit sits in the fast-decay band?",
      steps: [
        "Residual excitation e^{−Γt} = 10⁻³ at t = 120 ns",
        "Γ = ln(1000)/120 ns = 6.91/120 ns = 5.8 × 10⁷ s⁻¹",
        "Equivalent T₁ ≈ 17 ns",
      ],
      result: "To reset that fast, the qubit must decay with T₁ ≈ 17 ns while it sits in the fast band, compared with microseconds or more when protected. The page's single-exponential model is a simplification; the paper reports the measured result.",
    },
  ],
  practice: [
    { q: "What is the Purcell decay rate without a filter?", a: "γ_κ ≈ (g/Δ)²κ." },
    { q: "What does a bandpass Purcell filter pass, and what does it block?", a: "It passes a band around the readout frequencies and blocks the qubit frequency (and anything else outside the band)." },
    { q: "With ω_r = ω_f, κ_f/2π = 0.2 GHz and the qubit 1 GHz away, what is F?", a: "1/[1 + (2 × 1/0.2)²] = 1/101 ≈ 0.0099." },
    { q: "What lifetime control did Reed et al. demonstrate?", a: "A factor of 50, using fast flux pulses, and reset with 99.9% fidelity in 120 ns." },
    { q: "Why does a bandpass filter suit multiplexed readout?", a: "Several readout resonators can sit inside its passband while all qubits outside it are protected." },
    { q: "Does a Purcell filter improve T₁ limited by dielectric loss?", a: "No. It only suppresses decay through the readout path." },
    { q: "What suppression did Sete et al. predict for typical parameters?", a: "Up to two orders of magnitude, with the same measurement rate." },
  ],
  tryIt: [
    { label: "Readout Resonator", href: "/dictionary/readout-resonator" },
    { label: "Dispersive Readout", href: "/dictionary/dispersive-readout" },
  ],
  sources: [
    { label: "E. A. Sete, J. M. Martinis and A. N. Korotkov, “Quantum theory of a bandpass Purcell filter for qubit readout”, Phys. Rev. A 92, 012325 (2015)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of Eqs. (10)–(12) and the summary of the notch and bandpass designs.", href: "https://arxiv.org/abs/1504.06030" },
    { label: "M. D. Reed et al., “Fast reset and suppressing spontaneous emission of a superconducting qubit”, Appl. Phys. Lett. 96, 203110 (2010)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1003.0142" },
    { label: "D. Sank, E. Jeffrey et al., “Fast scalable state measurement with superconducting qubits”, Phys. Rev. Lett. 112, 190504 (2014)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1401.0257" },
    { label: "J. Heinsoo et al., “Rapid high-fidelity multiplexed readout of superconducting qubits”, Phys. Rev. Applied 10, 034040 (2018)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1801.07904" },
    { label: "F. Swiadek et al., PRX Quantum 5, 040326 (2024)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2307.07765" },
    { label: "A. Blais et al., “Circuit quantum electrodynamics”, Rev. Mod. Phys. 93, 025005 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/2005.12667" },
    { label: "QuantumAtlas calculation", note: "Suppression factors and T₁ estimates computed with NumPy on 9 December 2026, illustrative parameters." },
  ],
};
