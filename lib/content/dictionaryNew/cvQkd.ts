import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cvQkd: DictionaryTerm = {
  slug: "cv-qkd",
  term: "CV-QKD",
  shortDefinition: "Continuous-variable quantum key distribution: the key is encoded in the amplitude and phase quadratures of laser pulses and read out with homodyne or heterodyne detection, rather than in single photons counted by photon detectors. The standard protocol, posted by Grosshans and Grangier to arXiv in 2001, sends Gaussian-modulated coherent states and needs only telecom-style optical components.",
  category: "Cryptography & Communication",
  definition: "Discrete-variable QKD, such as BB84, encodes bits in properties of single photons and uses single-photon detectors. Continuous-variable QKD takes a different route. Alice prepares ordinary coherent laser pulses and shifts each one by a random amount in phase space: the two quadratures q and p, which are like the cosine and sine parts of the light's electric field, are each displaced by a number drawn from a Gaussian distribution. Bob measures one or both quadratures by mixing the incoming pulse with a strong reference beam, the local oscillator, in a homodyne or heterodyne detector, the same kind of detector used in coherent optical communication. Because the quadratures do not commute, no eavesdropper can measure them without adding noise, and the noise Bob sees above the vacuum level bounds what Eve can know. Early analyses showed the protocol only works when more than half the light reaches Bob, the 3 dB limit. Reverse reconciliation, in which Alice corrects her data to match Bob's instead of the other way round, removed that limit. CV-QKD offers high rates at short and metro distances and fits existing telecom hardware, but it is more sensitive to excess noise and needs very efficient error correction at long distances.",
  technicalDefinition: "In the Gaussian-modulated coherent-state protocol (Grosshans and Grangier, arXiv:quant-ph/0109084; experiment arXiv:quant-ph/0312016), Alice sends |α⟩ with Re α and Im α drawn from a zero-mean Gaussian of large variance. Bob measures q or p (homodyne, switching at random) or both (heterodyne, 'no-switching'). For a thermal-loss channel of transmissivity η modelled by an entangling cloner whose thermal mode has variance ω (ω = 1 for vacuum), the asymptotic key rates with perfect reconciliation and infinite modulation are, from Pirandola et al. (arXiv:1906.01645, Eqs. 82–85): direct reconciliation R◮ = ½ log₂[η(1 − η + ηω)/((1 − η)(η + (1 − η)ω))] − s(ω) + s(ω√((η + (1 − η)ω)/(1 − η + ηω))) and reverse reconciliation R◭ = ½ log₂[ω/((1 − η)(η + (1 − η)ω))] − s(ω), with s(x) = ((x + 1)/2) log₂((x + 1)/2) − ((x − 1)/2) log₂((x − 1)/2). For pure loss (ω = 1), R◮ = ½ log₂(η/(1 − η)), positive only for η > ½, and R◭ = −½ log₂(1 − η), exactly half the PLOB capacity.",
  analogy: "Instead of passing notes one word at a time (single photons), Alice hums a tune with tiny random wobbles in loudness and pitch. Bob records the tune against a reference tone. Anyone who taps the line has to listen too, and listening adds hiss that Bob can measure.",
  useCases: [
    "Metropolitan-scale QKD with high key rates",
    "QKD using standard telecom components such as coherent transmitters and balanced homodyne detectors",
    "Integration with classical coherent optical networks",
    "Studying Gaussian channels and the limits of quantum communication",
  ],
  relatedTerms: [
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "bb84-protocol", term: "BB84 Protocol" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "twin-field-qkd", term: "Twin-Field QKD" },
    { slug: "beam-splitter", term: "Beam Splitter" },
  ],
  misconceptions: [
    "CV-QKD does not need squeezed or entangled light. The Grosshans et al. experiment used coherent pulses with a few hundred photons and shot-noise-limited homodyne detection, and states that squeezed or entangled beams are not required.",
    "The 3 dB limit is not fundamental. It applies to direct reconciliation; with reverse reconciliation the coherent-state protocol stays secure at any transmittance under pure loss.",
    "CV-QKD does not use single-photon detectors. Its detectors measure field quadratures; this changes which side-channel attacks matter (for example, attacks on the local oscillator are listed separately in Pirandola et al.'s review).",
    "A small amount of excess noise is not harmless. In the QuantumAtlas calculation below, a thermal-mode variance of ω = 1.01 already cuts the reverse-reconciliation range to about 12 dB.",
  ],
  comparison: [
    "CV-QKD vs BB84: BB84 counts single photons with single-photon detectors; CV-QKD measures quadratures with standard detectors and gives high rates at short range, but is more sensitive to excess noise.",
    "Homodyne vs heterodyne CV-QKD: homodyne measures one quadrature chosen at random; heterodyne measures both at once and avoids basis sifting, which Pirandola et al. note increases the key rate.",
    "Direct vs reverse reconciliation: in direct reconciliation Bob guesses Alice's data and Eve, holding the lost light, competes on equal terms beyond 3 dB; in reverse reconciliation Alice guesses Bob's data, which Eve knows less well.",
    "Coherent-state vs squeezed-state CV-QKD: coherent states are easy to make; squeezed states (Cerf et al. 2000; Gottesman–Preskill) can give higher thresholds but need non-classical light.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Standard protocol", value: "Gaussian-modulated coherent states, Grosshans and Grangier, arXiv:quant-ph/0109084" },
    { label: "First experiment (2003)", value: "1.7 Mbit/s at zero loss, 75 kbit/s at 3.1 dB loss (Grosshans et al.)" },
    { label: "Direct reconciliation limit", value: "η > 0.5 (3 dB) under pure loss" },
    { label: "Reverse reconciliation, pure loss", value: "R = −½ log₂(1 − η), half the PLOB capacity" },
    { label: "Detection", value: "Shot-noise-limited homodyne or heterodyne with a local oscillator" },
  ],
  article: [
    {
      h: "How a coherent-state protocol runs",
      p: [
        "Pirandola et al.'s review (arXiv:1906.01645) lists the steps. Alice draws a random displacement from a zero-mean Gaussian of large variance and prepares the corresponding coherent state. She sends it through the channel, which is modelled as a thermal-loss channel with transmissivity η and some thermal noise. Bob measures with homodyne detection, switching at random between q and p, or with heterodyne detection, measuring both. If they switched quadratures, they sift. They then compare part of the data to estimate η and the noise, compute the maximum information Eve could have under a collective Gaussian attack, abort if it is too large, and otherwise run error correction and privacy amplification.",
        "In the 2003 experiment by Grosshans, Van Assche, Wenger, Brouri, Cerf and Grangier (arXiv:quant-ph/0312016), the pulses were 120 ns long at 800 kHz and 780 nm, each containing up to about 250 photons. Data bursts of 60,000 pulses were analysed. They reported a net key rate of about 1.7 Mbit/s for a loss-free line and 75 kbit/s at 3.1 dB loss, not counting a duty cycle of about 5% in their set-up.",
        "The important word in that result is 'beyond'. At 3.1 dB, less than half the light reached Bob, which was where the earlier analysis said security ended. The experiment used reverse reconciliation to go past that point.",
      ],
    },
    {
      h: "The 3 dB limit and reverse reconciliation",
      p: [
        "Imagine Eve replacing the lossy fibre with a lossless one and a beam splitter that keeps the lost fraction 1 − η of each pulse. If η < ½, Eve holds a better copy of Alice's signal than Bob does. In direct reconciliation, where Bob corrects his data towards Alice's, Eve can then always decode at least as well as Bob, and no key is possible. The review states the original protocol with direct reconciliation was limited to 50% transmittance, 3 dB.",
        "Reverse reconciliation flips the reference. Bob's measurement results become the key, and Alice corrects her data towards his. QuantumAtlas reading: Eve's copy split off before Bob's measurement, and Bob's measurement adds its own quantum noise to his result, so Eve cannot reconstruct his outcome as well as Alice can. The review states that reverse reconciliation made the coherent-state protocol secure against individual attacks at arbitrarily low transmittance. Security against collective Gaussian attacks was later shown independently by Navascués et al. and by García-Patrón and Cerf, according to the review.",
        "The formulas make this concrete. For pure loss, direct reconciliation gives ½ log₂(η/(1 − η)), which crosses zero exactly at η = ½. Reverse reconciliation gives −½ log₂(1 − η), positive for every η > 0 and equal to half the PLOB bound −log₂(1 − η).",
      ],
      table: {
        head: ["Loss", "η", "DR, homodyne", "RR, homodyne", "RR, heterodyne", "PLOB bound"],
        rows: [
          ["1 dB", "0.794", "0.975", "1.141", "1.430", "2.282"],
          ["3 dB", "0.501", "0.003", "0.502", "0.559", "1.003"],
          ["5 dB", "0.316", "< 0", "0.274", "0.292", "0.548"],
          ["10 dB", "0.100", "< 0", "0.076", "0.077", "0.152"],
          ["20 dB", "0.010", "< 0", "0.0072", "0.0073", "0.0145"],
          ["30 dB", "0.001", "< 0", "0.00072", "0.00072", "0.00144"],
        ],
        caption: "QuantumAtlas calculation of Pirandola et al.'s ideal rates (Eqs. 82–85), pure-loss channel (ω = 1), bits per channel use, perfect reconciliation, infinite modulation.",
      },
    },
    {
      h: "Excess noise and practical limits",
      p: [
        "Real channels add noise beyond pure loss, from the environment and from imperfect equipment. In the entangling-cloner model this appears as ω > 1. Eve is credited with all of it, so excess noise eats directly into the key.",
        "The reverse-reconciliation formula shows how sharply. With ω = 1.01 the homodyne rate turns negative at about 12 dB of loss; with ω = 1.05, at about 7 dB. Pure loss has no threshold at all. This is why CV-QKD experiments put great effort into noise suppression and why long-distance CV-QKD needs error-correcting codes that work very close to the Shannon limit at low signal-to-noise ratio. QuantumAtlas note: the thresholds are our evaluation of the review's formula, with perfect reconciliation.",
        "The review also lists CV-specific attacks, including attacks on the local oscillator and saturation attacks on detectors.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The 3 dB limit from a beam-splitter attack",
      setup: "QuantumAtlas derivation, individual attack, homodyne detection. Alice's modulation variance is V_A = 10 in shot-noise units. Eve replaces the line with a beam splitter of transmissivity η and keeps the reflected part. Each party's signal-to-noise ratio is (received fraction) × V_A over one unit of vacuum noise, and the Gaussian-channel information is ½ log₂(1 + SNR).",
      steps: [
        "η = 0.9: I(A:B) = ½ log₂(1 + 9) = 1.661 bits; I(A:E) = ½ log₂(1 + 1) = 0.5 bits. Key possible.",
        "η = 0.7: I(A:B) = ½ log₂(8) = 1.5; I(A:E) = ½ log₂(4) = 1.0. Key possible.",
        "η = 0.5: I(A:B) = I(A:E) = ½ log₂(6) = 1.292. Zero key.",
        "η = 0.4: I(A:B) = ½ log₂(5) = 1.161 < I(A:E) = ½ log₂(7) = 1.404. No key in direct reconciliation.",
      ],
      result: "Bob beats Eve only when he receives more light than she does, η > 0.5, which is the 3 dB limit. QuantumAtlas derivation and calculation.",
    },
    {
      title: "Reverse reconciliation as half the capacity",
      setup: "Pure-loss channel, ω = 1. Evaluate R◭ = −½ log₂(1 − η) and compare with PLOB K = −log₂(1 − η) (Pirandola et al.).",
      steps: [
        "Since R◭ = ½ K exactly for every η, the ratio is fixed at one half.",
        "At 10 dB (η = 0.1): K = 0.152, R◭ = 0.076 bits per use.",
        "At 30 dB (η = 0.001): K = 1.44 × 10⁻³, R◭ = 7.2 × 10⁻⁴.",
        "For small η both are proportional to η: R◭ ≈ 0.72η.",
        "Heterodyne detection does slightly better at low loss (0.559 vs 0.502 at 3 dB) because it measures both quadratures, and converges to the homodyne value at high loss.",
      ],
      result: "Ideal coherent-state CV-QKD with reverse reconciliation reaches 50% of the repeaterless capacity. QuantumAtlas calculation.",
    },
    {
      title: "How much excess noise CV-QKD can stand",
      setup: "Evaluate the reverse-reconciliation homodyne rate with thermal-mode variance ω slightly above 1 (perfect reconciliation, Pirandola et al. Eq. 83).",
      steps: [
        "ω = 1.02, 3 dB: rate 0.428 bits per use (vs 0.502 for pure loss).",
        "ω = 1.02, 10 dB: rate −0.0035, no key.",
        "ω = 1.01: the rate first turns negative at about 12.2 dB.",
        "ω = 1.05: the threshold falls to about 7.0 dB.",
        "Each threshold in fibre at 0.2 dB/km: 12.2 dB ≈ 61 km, 7.0 dB ≈ 35 km.",
      ],
      result: "At metro distances CV-QKD works well; reaching long distances requires keeping excess noise to a percent or less of the vacuum level. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Under pure loss, what is the direct-reconciliation rate at η = 0.8?",
      a: "½ log₂(0.8/0.2) = ½ log₂ 4 = 1 bit per channel use.",
    },
    {
      q: "What is the reverse-reconciliation rate at η = 0.5 under pure loss?",
      a: "−½ log₂(0.5) = 0.5 bit per channel use.",
    },
    {
      q: "Why does heterodyne detection avoid sifting?",
      a: "It measures both quadratures on every pulse, so there is no random basis choice to reconcile.",
    },
    {
      q: "What loss did the 2003 Grosshans et al. experiment show a 75 kbit/s key at, and why did it matter?",
      a: "3.1 dB, just beyond the 3 dB limit of direct reconciliation, showing that reverse reconciliation works in practice.",
    },
    {
      q: "Why is Eve credited with all excess noise?",
      a: "Alice and Bob cannot distinguish noise from an attack, so a worst-case security proof must assume Eve caused it and holds the corresponding information.",
    },
  ],
  tryIt: [
    { label: "Dictionary: coherent state", href: "/dictionary/coherent-state" },
    { label: "Dictionary: squeezed state", href: "/dictionary/squeezed-state" },
    { label: "BB84 Quantum Key Lab: QKD versus post-quantum cryptography", href: "/bb84-quantum-key-lab/qkd-versus-post-quantum-cryptography" },
  ],
  sources: [
    {
      label: "Grosshans and Grangier, Continuous variable quantum cryptography using coherent states, arXiv:quant-ph/0109084",
      note: "arXiv abstract page and PDF opened 9 December 2026. The coherent-state protocol.",
      href: "https://arxiv.org/abs/quant-ph/0109084",
    },
    {
      label: "Grosshans, Van Assche, Wenger, Brouri, Cerf and Grangier, Quantum key distribution using gaussian-modulated coherent states, arXiv:quant-ph/0312016",
      note: "arXiv abstract page and PDF opened 9 December 2026. Experiment: pulse parameters, 1.7 Mbit/s and 75 kbit/s at 3.1 dB, reverse reconciliation, no squeezing needed.",
      href: "https://arxiv.org/abs/quant-ph/0312016",
    },
    {
      label: "Pirandola et al., Advances in quantum cryptography, arXiv:1906.01645",
      note: "arXiv abstract page and PDF opened 9 December 2026. Protocol steps, 3 dB DR limit, RR, collective attacks, rate formulas Eqs. 82–85, attack categories.",
      href: "https://arxiv.org/abs/1906.01645",
    },
    {
      label: "Pirandola, Laurenza, Ottaviani and Banchi, Fundamental limits of repeaterless quantum communications, arXiv:1510.08863",
      note: "arXiv abstract page and PDF opened 9 December 2026. Capacity −log₂(1 − η).",
      href: "https://arxiv.org/abs/1510.08863",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Beam-splitter attack derivation, rate table from Eqs. 82–85, and excess-noise thresholds, computed with NumPy on 9 December 2026.",
    },
  ],
};
