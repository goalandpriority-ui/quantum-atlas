import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumRandomNumberGenerator: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Randomness from measurement",
      p: [
        "A quantum random number generator (QRNG) produces random bits from a quantum measurement whose outcome is unpredictable in principle, not just hard to predict. The textbook example is a single photon meeting a 50:50 beam splitter: it goes to one detector or the other, and by the Born rule nothing, including full knowledge of the device, predicts which. Classical pseudo-random generators are deterministic algorithms; classical hardware generators use thermal or electrical noise that is unpredictable in practice but obeys deterministic physics underneath.",
        "Real devices are never perfect. Detectors have different efficiencies, electronics add classical noise, and an attacker might know or influence part of the process. So every practical QRNG has two parts: a quantum entropy source and a randomness extractor that turns partly random raw bits into shorter, nearly uniform output.",
      ],
    },
    {
      h: "Common physical sources",
      table: {
        head: ["Source", "What is measured", "Typical trait"],
        rows: [
          ["Beam splitter path", "Which detector a single photon hits", "Simple; rate limited by detector dead time"],
          ["Photon arrival time", "When a photon is detected", "Several bits per detection"],
          ["Vacuum fluctuations", "Quadrature noise of the vacuum with a homodyne detector", "Very high rates, standard optics"],
          ["Laser phase noise", "Random phase from spontaneous emission", "High rates; used in chip-scale products"],
          ["Radioactive decay", "Timing of decays", "Historic; slow"],
        ],
        caption: "General categories; rates and specifications vary by device and are not compared here.",
      },
    },
    {
      h: "Measuring randomness: min-entropy",
      p: [
        "For security, the right measure is min-entropy, H_min = −log₂ p_max, where p_max is the probability of the most likely outcome. It answers: how well can the best possible guess do? A perfectly fair bit has 1 bit of min-entropy; a coin that lands heads 55% of the time has about 0.86. An extractor can turn n raw bits with total min-entropy k into nearly k uniform bits, minus a small security margin.",
      ],
      formula: [
        "H_min(X) = −log₂ max_x P(X = x)",
        "output length ≈ k − 2 log₂(1/ε)  (leftover hash lemma)",
      ],
    },
    {
      h: "Levels of trust",
      list: [
        "Trusted device: the model of the source is trusted and the min-entropy is estimated from it. Fast and practical.",
        "Semi-device-independent: some assumptions (such as a bound on dimension or energy) but not a full model.",
        "Source-independent: the measurement is trusted, the source is not.",
        "Device-independent: randomness is certified by a Bell inequality violation alone. Even devices built by an adversary cannot fake it. Rates are very low, and such generators have been built only in laboratories, such as Pironio and colleagues' 2010 experiment, which certified 42 random numbers, and a 2017 Bell-test experiment that produced 256 certified random bits.",
      ],
    },
    {
      h: "Where QRNGs are used",
      p: [
        "Cryptographic keys, nonces and seeds; QKD itself, which needs random basis choices; lotteries and gaming where auditable randomness matters; and Monte Carlo simulation. For most software, a well-seeded cryptographic pseudo-random generator is already adequate; the value of a QRNG lies in providing a high-quality seed whose entropy can be argued from physics.",
      ],
    },
    {
      h: "Testing is not proof",
      p: [
        "Statistical test suites such as NIST SP 800-22 or Dieharder check output for patterns. Passing them shows the absence of obvious defects, not true randomness: the digits of π or the output of a good pseudo-random algorithm pass them too. That is why QRNG design focuses on the entropy model of the physical source and on health tests that watch the raw signal for failures.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Min-entropy of a biased source",
      setup: "Detector imbalance makes the raw bit 1 with probability 0.55.",
      steps: [
        "p_max = 0.55",
        "H_min = −log₂ 0.55 ≈ 0.862 bits per raw bit",
        "1,000,000 raw bits carry about 862,000 bits of min-entropy",
      ],
      result: "An extractor can output somewhat fewer than 862,000 nearly uniform bits from that block.",
    },
    {
      title: "Von Neumann extractor",
      setup: "Take raw bits in pairs. Output 0 for 01, 1 for 10, nothing for 00 or 11. Bits are independent with P(1) = 0.55.",
      steps: [
        "P(01) = P(10) = 0.55 × 0.45 = 0.2475, so output is exactly unbiased",
        "Output per pair: 2 × 0.2475 = 0.495 bits",
        "Output per raw bit: 0.2475",
      ],
      result: "Perfect balance, but only about a quarter of the raw bits survive, well below the 0.862 min-entropy. Hash-based extractors waste less, and Von Neumann's trick also fails if raw bits are correlated.",
    },
    {
      title: "How small should the error ε be?",
      setup: "Using the leftover hash lemma with k = 1,000 bits of min-entropy and ε = 2⁻⁶⁴.",
      steps: [
        "Penalty: 2 log₂(1/ε) = 128 bits",
        "Output: about 1,000 − 128 = 872 bits",
      ],
      result: "The output is within statistical distance 2⁻⁶⁴ of uniform, regardless of how the raw source distributes its entropy.",
    },
  ],
  practice: [
    { q: "Why does a QRNG need an extractor?", a: "Raw bits are biased or noisy, so they must be compressed into nearly uniform output." },
    { q: "What is the min-entropy of a bit that is 1 with probability 0.75?", a: "−log₂ 0.75 ≈ 0.415 bits." },
    { q: "Does passing a statistical test suite prove randomness?", a: "No. It only shows no obvious pattern was found." },
    { q: "What certifies randomness in a device-independent QRNG?", a: "A Bell inequality violation." },
    { q: "In the Von Neumann extractor, what is output for the pair 10?", a: "1." },
  ],
  tryIt: [
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    { label: "Dictionary: Born rule", href: "/dictionary/born-rule" },
  ],
  sources: [
    { label: "M. Herrero-Collantes and J. C. Garcia-Escartin, “Quantum random number generators”, arXiv:1604.03304 (Reviews of Modern Physics 89, 015004, 2017)", note: "Opened 12 Dec 2026. Review; includes von Neumann extraction, in which pairs of equal results are discarded.", href: "https://arxiv.org/abs/1604.03304" },
    { label: "S. Pironio et al., “Random numbers certified by Bell's theorem”, arXiv:0911.3427 (Nature, 2010)", note: "Opened 12 Dec 2026. A Bell inequality violation guarantees 42 new random numbers with 99% confidence.", href: "https://arxiv.org/abs/0911.3427" },
    { label: "P. Bierhorst et al., “Experimentally generated random numbers certified by the impossibility of superluminal signaling”, arXiv:1702.05178 (2017)", note: "Opened 12 Dec 2026. From the data of a Bell test experiment, an extractor produced 256 new random bits, uniform to within 0.001.", href: "https://arxiv.org/abs/1702.05178" },
    { label: "NIST SP 800-90B, “Recommendation for the Entropy Sources Used for Random Bit Generation” (January 2018)", note: "Opened 12 Dec 2026. Defines min-entropy as −log₂ of the largest outcome probability, the measure of how well guessing the most likely output works.", href: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
