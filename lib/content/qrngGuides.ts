export const QRNG_REVIEWED = "December 2026";

export type RSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "entropy" | "tests" | "pass" | "cert";
};

export type QrngGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: RSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "NIST Special Publication 800-22, “A Statistical Test Suite for Random and Pseudorandom Number Generators for Cryptographic Applications”", note: "Source of the three tests and of the worked examples used to check the lab. Formulas and example values are given from memory of the document." },
  { label: "NIST Special Publication 800-90B, “Recommendation for the Entropy Sources Used for Random Bit Generation”", note: "Describes entropy estimation for noise sources. Cited from memory and not used for any number here." },
  { label: "J. von Neumann, “Various techniques used in connection with random digits” (1951)", note: "The pairing method. Cited from memory." },
  { label: "J. Håstad, R. Impagliazzo, L. Levin and M. Luby, “A pseudorandom generator from any one-way function” (1999)", note: "A standard source for the leftover hash lemma. Cited from memory." },
  { label: "S. Pironio et al., “Random numbers certified by Bell’s theorem”, Nature (2010)", note: "Source of the CHSH-based entropy bound, as I recall it." },
  { label: "X. Ma, X. Yuan, Z. Cao, B. Qi and Z. Zhang, “Quantum random number generation”, npj Quantum Information (2016)", note: "A review of physical schemes and post-processing. Cited from memory." },
];

const DEMO = `import numpy as np
from math import sqrt, log2
from scipy.special import erfc, gammaincc

def monobit(bits):
    n = len(bits)
    s = abs(np.sum(2 * bits - 1)) / sqrt(n)
    return erfc(s / sqrt(2))

def runs(bits):
    n = len(bits); pi = bits.mean()
    v = 1 + int(np.sum(bits[1:] != bits[:-1]))
    return erfc(abs(v - 2 * n * pi * (1 - pi)) / (2 * sqrt(2 * n) * pi * (1 - pi)))

def block_freq(bits, M):
    N = len(bits) // M
    pis = bits[:N * M].reshape(N, M).mean(axis=1)
    chi = 4 * M * np.sum((pis - 0.5) ** 2)
    return gammaincc(N / 2, chi / 2)

ex1 = np.array(list("1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000"), dtype=int)
print("monobit example", round(monobit(ex1), 6))
print("runs example", round(runs(np.array(list("1001101011"), dtype=int)), 6))
print("block example", round(block_freq(np.array(list("0110011010"), dtype=int), 3), 6))

def von_neumann(bits):
    a, b = bits[0:len(bits) - 1:2], bits[1::2]
    return a[a != b]

rng = np.random.default_rng(1)
for p in (0.5, 0.7, 0.9):
    x = (rng.random(400000) < p).astype(int)
    y = von_neumann(x)
    print("p", p, "yield", round(len(y) / len(x), 4), "exact p(1-p)", round(p * (1 - p), 4), "output mean", round(y.mean(), 3))

def certified(S):
    return 0.0 if S <= 2 else 1 - log2(1 + sqrt(max(0.0, 2 - S * S / 4)))
for S in (2.0, 2.2, 2.5, 2.7, 2 * sqrt(2)):
    print("S", round(S, 3), "certified min-entropy per run", round(certified(S), 4))
`;

export const guides: QrngGuide[] = [
  {
    slug: "what-is-a-quantum-random-number-generator",
    title: "What is a quantum random number generator?",
    summary: "A quantum random number generator turns a measurement whose result is not determined beforehand into bits. This guide explains the source, why it differs from software, and why raw bits still need processing.",
    minutes: 8,
    sections: [
      {
        h: "Two kinds of randomness",
        p: [
          "A software generator, a pseudo-random one, is a deterministic procedure. Give it the same starting value, the seed, and it produces the same sequence every time. Its output can pass every statistical test and still be fully predictable by anyone who knows the seed and the algorithm. The seeded generator in this lab is exactly that: it passes the tests in the third tab because it is a good one, not because it is unpredictable.",
          "A quantum random number generator uses a physical process whose outcome, according to quantum theory, is not fixed before it is measured. The simplest picture is a single photon at a beam splitter. The photon is detected in one of the two outputs, and quantum theory gives only the probabilities. Other schemes read the phase noise of a laser, the arrival times of photons, or the fluctuations of the vacuum, as I recall from the reviews.",
        ],
      },
      {
        h: "From a physical signal to bits",
        list: [
          "Source. A photon, a laser or another quantum process gives a signal with some randomness in it.",
          "Detection. A detector turns the signal into numbers. Detectors have noise, dead time and bias.",
          "Digitisation. The numbers become raw bits. If the beam splitter is not exactly balanced, the raw bits are biased, as the first tab shows.",
          "Post-processing. An extractor turns the raw bits into fewer bits that are close to uniform. The next guides cover two of them.",
          "Checks. Statistical tests run on the output to catch gross failures.",
        ],
      },
      {
        h: "What raw bits look like",
        p: [
          "Take an unbalanced splitter with chance p = 0.7 of one output. Each raw bit has Shannon entropy 0.8813 bits but min-entropy only 0.5146 bits. A 128-bit string of such bits is worth about 65.9 bits of guessing resistance for an attacker who knows p, my own arithmetic from the formula in the next guide, rather than 128. The table gives more cases.",
        ],
        table: "entropy",
      },
      {
        h: "What a quantum source does and does not give you",
        list: [
          "It gives randomness that does not come from a seed that someone could have copied. That is a different guarantee from passing a test.",
          "It does not give uniform bits. Imperfect devices bias the output, and classical noise in the detector can add predictable parts.",
          "It does not certify itself. Whether the output is quantum random depends on trusting the device, unless a Bell test is used, as the last-but-one guide describes.",
          "Most applications do not need it. Cryptographic software commonly seeds a generator from operating-system entropy, and the myths page on this site discusses when a quantum source matters.",
        ],
        callout: "A quantum source is random by physics. A pseudo-random one is random by appearance. Neither the tests nor the bits themselves say which one you have.",
      },
    ],
    tryIt: [
      { label: "Lab, Source tab: slide p and read the two entropies", href: "/quantum-random-number-lab" },
      { label: "Dictionary: Quantum random number generator", href: "/dictionary/quantum-random-number-generator" },
      { label: "Circuit Builder: random number generator example", href: "/circuit-builder/examples#random-number-generator" },
    ],
    faq: [
      { q: "Is a Hadamard gate and a measurement a quantum random number generator?", a: "It is the textbook picture of one. A real device has to be built, calibrated and checked, and its raw output is rarely perfectly fair." },
      { q: "Can a quantum computer simulator generate quantum random numbers?", a: "No. A simulator on classical hardware uses a pseudo-random generator to imitate the measurement." },
      { q: "Do I need one for everyday security?", a: "Usually not. See the myths page for the argument." },
    ],
    related: ["entropy-bias-and-min-entropy", "von-neumann-and-randomness-extraction", "what-statistical-tests-cannot-prove"],
  },
  {
    slug: "entropy-bias-and-min-entropy",
    title: "Entropy, bias and min-entropy",
    summary: "Shannon entropy measures average surprise, and min-entropy measures how well the best guess does. For a biased bit the second is smaller, and it is the one that sets security.",
    minutes: 8,
    sections: [
      {
        h: "Two entropies",
        p: [
          "For a bit that is 1 with chance p, the Shannon entropy is h(p) = −p log₂ p − (1 − p) log₂(1 − p). It is the average number of fair bits' worth of surprise. The min-entropy is −log₂ max(p, 1 − p), the surprise of the likeliest value. It is the right measure for an attacker, because an attacker guesses the likeliest value first, and succeeds with chance max(p, 1 − p).",
          "The two agree at p = 1/2, where both are 1. For any other p, the min-entropy is smaller. At p = 0.7 the Shannon entropy is 0.8813 and the min-entropy 0.5146. At p = 0.9 they are 0.4690 and 0.1520.",
        ],
        formula: ["h(p) = −p log₂ p − (1 − p) log₂(1 − p)", "H_min(p) = −log₂ max(p, 1 − p)"],
      },
      {
        h: "n bits",
        p: [
          "For n independent bits with the same bias, the likeliest string is the one that repeats the likelier bit n times, with chance max(p, 1 − p)^n. So the min-entropy is n times the per-bit value. A 128-bit string from a p = 0.7 source has 128 × 0.5146 = 65.9 bits of min-entropy, and an attacker who knows p guesses it with chance 2^−65.9, which is about 2^62, roughly 5×10^18, times better than 2^−128 would suggest. The table shows the guess resistance for several biases.",
        ],
        table: "entropy",
      },
      {
        h: "A small bias is not small",
        p: [
          "At p = 0.55 the bias looks mild, but 128 bits are worth 110.4 bits, a loss of 17.6 bits of guessing resistance. At p = 0.6 the loss is 33.7 bits. For small bias the min-entropy loss per bit grows in proportion to the bias, while the Shannon loss grows with its square, which is another reason the two should not be confused. This is why practical designs measure the bias of the device and extract accordingly, and do not assume it is zero.",
          "The lab’s Source tab draws 2,000 raw bits and shows the sample fraction of ones next to the exact entropies. For small samples the observed fraction wanders, so the bias of a device has to be estimated from long runs and with an uncertainty, and the estimate feeds the extractor.",
        ],
      },
      {
        h: "Extraction cannot beat the entropy",
        list: [
          "No extractor can output more fair bits than the source holds in entropy. The von Neumann scheme, in the next guide, stays below the Shannon entropy: the lab checks that p(1 − p) is below h(p) for every p from 0.01 to 0.99.",
          "Seeded hashing aims at the min-entropy, which is lower, and gives a guarantee that holds against the best guess.",
          "If the bits are correlated, these per-bit formulas do not apply. The entropy of the whole string has to be bounded another way.",
        ],
        callout: "Shannon entropy is the average, min-entropy is the best guess. Security uses the second. 128 bits at p = 0.7 are worth 65.9 bits.",
      },
    ],
    tryIt: [
      { label: "Lab, Source tab: compare the three lines on the chart", href: "/quantum-random-number-lab" },
      { label: "Future: Quantum randomness", href: "/future/quantum-randomness-future" },
    ],
    faq: [
      { q: "Why not just use Shannon entropy?", a: "It overstates what an attacker faces. Two sources with the same Shannon entropy can have very different min-entropy." },
      { q: "Is min-entropy the same as guessing probability?", a: "It is the logarithm of it. Min-entropy of k bits means the best guess succeeds with chance 2^−k." },
      { q: "What if p is not known?", a: "It has to be bounded from measurements or from a device model. A wrong bound gives an unsafe output length." },
    ],
    related: ["what-is-a-quantum-random-number-generator", "von-neumann-and-randomness-extraction", "seeded-hashing-and-the-leftover-hash-lemma"],
  },
  {
    slug: "von-neumann-and-randomness-extraction",
    title: "Von Neumann and randomness extraction",
    summary: "Pair the bits, keep 01 and 10, discard the rest. For independent bits the output is exactly fair whatever p is. This guide computes the yield and shows where the method breaks.",
    minutes: 8,
    sections: [
      {
        h: "The method",
        p: [
          "Read the raw bits two at a time. A pair 01 outputs 0, and a pair 10 outputs 1. A pair 00 or 11 outputs nothing. For independent bits with chance p of a 1, the chance of 01 is (1 − p)p, and the chance of 10 is p(1 − p). They are equal, so given that a pair is kept, the output bit is fair, whatever p is. This is the von Neumann extractor, cited from memory to a 1951 paper. It needs no knowledge of p.",
          "A pair is kept with chance 2p(1 − p), and uses two input bits. So the output per input bit is p(1 − p). At p = 0.5 that is 0.25, at p = 0.7 it is 0.21, at p = 0.9 it is 0.09 and at p = 0.99 it is 0.0099.",
        ],
        formula: ["yield per input bit = p (1 − p)"],
      },
      {
        h: "Checked by simulation",
        p: [
          "The lab generated 400,000 independent bits for each of four values of p and ran the extractor. The measured yields are 0.2509, 0.2098, 0.0900 and 0.0100, against 0.2500, 0.2100, 0.0900 and 0.0099 from the formula. The share of ones in the outputs is 0.4976, 0.4983, 0.4970 and 0.4868, and the frequency test passes in every case. The last, at p = 0.99, has only about 4,000 output bits, so its share of ones is noisier. A separate NumPy run in the last guide, with its own random numbers, gives yields 0.2507, 0.2106 and 0.0896 and output means near 0.5.",
          "The yield is wasteful. Even at p = 0.5 it keeps a quarter of the input. It is also always below the Shannon entropy h(p), which is the most any method could extract per bit. The lab checks p(1 − p) ≤ h(p) over a grid of p values. At p = 0.7 the extractor yields 0.21 bits per input bit against an entropy of 0.8813.",
        ],
        table: "entropy",
      },
      {
        h: "Where it breaks",
        p: [
          "The argument that 01 and 10 are equally likely uses independence. If neighbouring bits depend on each other, the pairs are not independent and the output is not guaranteed to be fair or independent.",
          "The lab’s sticky source repeats the previous bit with chance r. Run through the extractor at 400,000 inputs, the output has a fair share of ones for every r tried, 0.4991, 0.4977, 0.4977 and 0.5016 for r = 0.5, 0.6, 0.7 and 0.8. But the runs test on the first 20,000 output bits gives p-values 0.208 at r = 0.5 and below 0.0001 for r = 0.6, 0.7 and 0.8. The output is balanced and still not random, because the outputs inherit the correlation. A frequency test alone would call it fine.",
        ],
      },
      {
        h: "When to use it",
        list: [
          "When the bits are independent, the bias is unknown or drifts, and the loss of most of the data is acceptable.",
          "Not when there are correlations from the detector, such as dead time or afterpulses, unless they are removed first.",
          "Seeded hashing, the next guide, keeps more of the data and handles weaker assumptions, at the cost of needing a min-entropy bound and a seed.",
        ],
        callout: "Von Neumann: pairs 01 and 10 become 0 and 1. Exactly fair for independent bits, yield p(1 − p) per input bit, and broken by correlation even when the output looks balanced.",
      },
    ],
    tryIt: [
      { label: "Lab, Extraction tab: switch the source to Sticky and read the runs column", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Does it need p?", a: "No. Any fixed p gives fair output for independent bits. That is its main appeal." },
      { q: "Why is the output at p = 0.99 noisier?", a: "Only 0.99% of the input survives, so the same input gives far fewer output bits to estimate a fraction from." },
      { q: "Can it be iterated to waste less?", a: "Yes. Variants reuse the discarded pairs. I do not cover them here." },
    ],
    related: ["entropy-bias-and-min-entropy", "seeded-hashing-and-the-leftover-hash-lemma", "nist-style-statistical-tests"],
  },
  {
    slug: "seeded-hashing-and-the-leftover-hash-lemma",
    title: "Seeded hashing and the leftover hash lemma",
    summary: "Multiplying the raw bits by a random Toeplitz matrix gives near-uniform output of about n·Hmin minus a margin. This guide implements it, checks it exactly on a small case, and states what the lemma assumes.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "A universal hash function family has the property that any two different inputs collide with chance at most 1/2^m under a randomly chosen member of the family. The leftover hash lemma, as I recall it, says that hashing a string with min-entropy k down to m bits with a randomly chosen member gives an output close to uniform, with a distance that shrinks as k − m grows. In the form used for output lengths, the safe length is about m = n Hmin − 2 log₂(1/ε), where ε is the allowed distance from uniform. I state this from memory and have not re-derived it here.",
          "The Toeplitz family is a simple choice. A random seed of n + m − 1 bits fills an m × n matrix whose entries are constant along each diagonal. Each output bit is the XOR of the input bits selected by one row, an arithmetic over two values with no carries.",
        ],
        formula: ["output length  m = floor( n · H_min − 2 · log₂(1/ε) )"],
      },
      {
        h: "What the lab did",
        p: [
          "Take n = 2,000 raw bits with p = 0.7. The min-entropy per bit is 0.5146, and with ε = 2^−32 the length formula gives m = 965. The raw input fails the frequency test with a p-value of 4×10⁻⁷⁵, since 70% of its bits are ones. The 965 hashed bits have 50.26% ones and a frequency p-value of 0.872.",
          "Two further checks support the code. First, the hash is linear: with the same seed, hashing the XOR of two inputs gives the XOR of the two hashes, which the lab confirmed on random inputs. Second, a case small enough to enumerate. With n = 6 raw bits at p = 0.8 and m = 2 output bits, the lab summed over all 2^7 seeds and all 64 inputs, weighted by their exact probabilities. The four output values had probabilities 0.25005, 0.24998, 0.24998 and 0.24998, a distance from uniform of 0.00005. The raw string’s likeliest value has chance 0.2621, so the hash removed the bias. The raw min-entropy there is 1.93 bits, and m = 2 is slightly above it, so this is an illustration of near-uniformity, not of the length formula.",
        ],
        table: "entropy",
      },
      {
        h: "What the lemma needs",
        list: [
          "A lower bound on the min-entropy of the whole raw string. For independent bits it is n times the per-bit value, and the bias must be measured or bounded. A wrong bound gives output that is not as random as claimed.",
          "A seed that is uniformly random and independent of the raw bits. The seed is long, n + m − 1 bits here. As I recall, seeds can often be reused across many hashes, but that depends on the application and I do not give a rule.",
          "Quantum side information. If an attacker holds quantum information about the raw bits, the formulas change, and a quantum version of the lemma is used. This lab does not model it.",
        ],
        callout: "Seeded hashing keeps about n·Hmin − 2 log₂(1/ε) bits, much more than von Neumann at the same bias, but it needs a min-entropy bound and a random seed.",
      },
    ],
    tryIt: [
      { label: "Lab, Extraction tab: set p = 0.7, n = 2,000, margin 2^−32", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Why Toeplitz?", a: "It is cheap to describe, needs a short seed for its output size, and belongs to a universal family. Other families exist." },
      { q: "What does ε mean?", a: "The allowed distance of the output from perfectly uniform. Smaller ε costs more output length, 2 log₂(1/ε) bits." },
      { q: "Does hashing add randomness?", a: "No. It concentrates what is there. The output is never longer than the entropy allows." },
    ],
    related: ["von-neumann-and-randomness-extraction", "entropy-bias-and-min-entropy", "what-statistical-tests-cannot-prove"],
  },
  {
    slug: "nist-style-statistical-tests",
    title: "NIST-style statistical tests",
    summary: "Three tests: the share of ones, the number of runs, and the share of ones in blocks. This guide gives their formulas, how the lab checked them against the published examples, and what a pass rate of 99% means.",
    minutes: 9,
    sections: [
      {
        h: "Three tests",
        list: [
          "Frequency (monobit). Count +1 for each 1 and −1 for each 0 and sum, S. The statistic is |S|/√n and the p-value is erfc(|S|/√(2n)).",
          "Runs. A run is an unbroken stretch of equal bits. With π the share of ones and V the number of runs, the p-value is erfc(|V − 2nπ(1 − π)| / (2√(2n) π(1 − π))). The test needs |π − 1/2| below 2/√n, otherwise it is not run and counts as a fail.",
          "Block frequency. Split into blocks of M bits and compute the share of ones in each, π_i. The statistic is χ² = 4M Σ(π_i − 1/2)², and the p-value is the upper regularised incomplete gamma function Q(N/2, χ²/2) for N blocks.",
        ],
        p: ["These follow my recollection of NIST SP 800-22. A p-value is the chance that a perfect source gives a result at least this extreme. The lab counts a p-value below 0.01 as a fail."],
      },
      {
        h: "How the lab was checked",
        p: [
          "SP 800-22 works examples for each test, as I recall them. For the frequency test, a 100-bit string gives a p-value of 0.109599. For the runs test, the 10-bit string 1001101011 gives 0.147232. For block frequency with M = 3, the string 0110011010 gives 0.801252. The lab’s code reproduces all three to six digits, and the NumPy script in the last guide does the same. The special functions were also compared with SciPy at five arguments each for the complementary error function and the incomplete gamma function, and agree to nine digits.",
          "The agreement is reassuring about the arithmetic and about my recall of the example values, since the two would not match by accident. It does not prove that the lab’s block size choice, one hundredth of the length, matches the one NIST recommends.",
        ],
      },
      {
        h: "False alarms and power",
        p: [
          "A fair source fails each test one time in a hundred by design. Over 1,000 samples of 10,000 bits from the seeded generator, the pass rates were 99.3%, 98.9% and 99.2%, and over the 500 samples of the table below they were 99.0%, 99.4% and 99.4%. So a single fail is weak evidence. A reasonable use is to run many samples and look at the pass rate, or at the whole set of p-values.",
          "The tests differ in what they detect. The table gives one sample of each flaw, and the next table gives pass rates over 500 samples.",
        ],
        table: "tests",
      },
      {
        h: "Pass rates over 500 samples",
        table: "pass",
        p: [
          "A bias of p = 0.51 passes the frequency test 73% of the time at 10,000 bits, so a short test misses it often. At p = 0.52 it passes 7.6%. The sticky source at r = 0.52 passes the frequency test 98.8% of the time and the runs test only 8%. The low bit of the congruential generator passes frequency and block tests every time and fails runs every time. No one test sees all flaws.",
        ],
        callout: "Frequency, runs and block tests check different things. A fair source passes each about 99% of the time. A pass is evidence of no gross flaw, nothing more.",
      },
    ],
    tryIt: [
      { label: "Lab, Tests tab: pick each source and press Repeat on 300 samples", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Is the suite complete?", a: "No. The full NIST suite has many more tests, and the lab implements three." },
      { q: "Why does the runs test return zero sometimes?", a: "It requires the share of ones to be close to a half first. If that fails, the test reports p = 0 as in the NIST description." },
      { q: "Does a p-value near 1 mean the source is good?", a: "No. The low bit of the congruential generator gives 1.0000 on frequency because it alternates perfectly, which is too regular." },
    ],
    related: ["what-statistical-tests-cannot-prove", "von-neumann-and-randomness-extraction", "run-a-randomness-calculation-in-code"],
  },
  {
    slug: "what-statistical-tests-cannot-prove",
    title: "What statistical tests cannot prove",
    summary: "A seeded software generator passes the tests and is fully predictable. This guide separates statistical quality from unpredictability and says what each evidence can and cannot support.",
    minutes: 8,
    sections: [
      {
        h: "Looks random is not unpredictable",
        p: [
          "The seeded generator in the lab passes all three tests at the rates a fair source should. It is a short deterministic program. Anyone who knows its seed can reproduce every bit. Statistical tests ask whether the bits have the properties of a fair source, and a good pseudo-random generator is designed to have them. A test can reject a source. It cannot confirm that a source is unpredictable.",
          "The same holds in reverse for a real quantum source. Its output can fail a test through bias or detector artefacts, and still be quantum in origin. The tests measure the output. They do not measure the origin.",
        ],
        table: "tests",
      },
      {
        h: "What each kind of evidence can support",
        list: [
          "Statistical tests: that nothing gross is wrong with the bits.",
          "A device model and calibration: that the source has at least some min-entropy, which feeds an extractor.",
          "An extractor with a proof: that output of a stated length is close to uniform, given the entropy bound and a good seed.",
          "A Bell test: that outputs are unpredictable under assumptions about the setup, and without trusting the inner workings of the devices. The next guide covers it.",
        ],
      },
      {
        h: "Weak flaws and short samples",
        p: [
          "The pass table shows that small flaws pass often. A bias of p = 0.51 passes the frequency test 73% of the time at 10,000 bits. Yet at that bias 128 bits lose about 3.7 bits of guessing resistance, by the min-entropy formula, and that loss is what an attacker cares about. The test is a poor measure of it.",
          "The pass rates also depend on the sample length. The frequency statistic for bias 0.51 is 0.02 √n, which is 2.0 at 10,000 bits, near the 1% cutoff of 2.58, and 6.3 at 100,000 bits, so a longer sample would catch it. The lab’s tables use 10,000 bits.",
        ],
        table: "pass",
      },
      {
        h: "A sensible stack",
        list: [
          "Characterise the source and bound its min-entropy with a model and measurements.",
          "Extract with a proven method, with a margin for error.",
          "Run continuous health tests on the raw data, to catch the device failing in operation.",
          "Run statistical tests as a sanity check, and treat a fail as a reason to investigate.",
          "Use certification only where a Bell test or similar is practical and the assumptions are accepted.",
        ],
        callout: "Tests can reject a source. They cannot show that a source is unpredictable. Entropy bounds, extraction proofs and Bell tests answer other questions.",
      },
    ],
    tryIt: [
      { label: "Lab, Tests tab: select the seeded generator, then the low bit of the LCG", href: "/quantum-random-number-lab" },
      { label: "Myth: Quantum random numbers are required for security", href: "/myths/quantum-random-numbers-required-for-security" },
    ],
    faq: [
      { q: "Does a pseudo-random generator ever fail the tests?", a: "Poor ones do, such as the low bit of the congruential generator here. Good ones are built to pass." },
      { q: "So why use a quantum source?", a: "For its origin. If the guarantee you need is that no seed exists that anyone could copy, the source matters, not the test results." },
      { q: "Is 3.7 bits a real loss?", a: "It is 128 × (1 − 0.9714) for p = 0.51, for an attacker who knows p. It is small at that bias and grows with the bias." },
    ],
    related: ["nist-style-statistical-tests", "certified-randomness-from-bell-tests", "seeded-hashing-and-the-leftover-hash-lemma"],
  },
  {
    slug: "certified-randomness-from-bell-tests",
    title: "Certified randomness from Bell tests",
    summary: "A CHSH violation can bound how unpredictable the outputs are without trusting the devices. This guide gives the entropy bound as recalled, tabulates it for noisy sources and lists the conditions.",
    minutes: 8,
    sections: [
      {
        h: "The idea",
        p: [
          "A Bell test checks that two separated devices produce correlations that no local pre-agreed answers could explain. If they do, the outputs cannot all have been determined in advance, so some of them must carry fresh randomness. This is the observation behind certified randomness, which Pironio and collaborators developed in 2010, as I recall.",
          "The bound I use for the min-entropy per run is 1 − log₂(1 + √(2 − S²/4)) for a CHSH value S, as I recall it from that work. At S = 2, the classical limit, it gives zero. At S = 2√2 it gives one full bit. In between it rises smoothly. I did not open the paper while writing this, and I checked only that the formula has these two end values and that it grows with S.",
        ],
        formula: ["H_min per run ≥ 1 − log₂( 1 + √(2 − S²/4) )"],
      },
      {
        h: "Noisy sources",
        p: [
          "For the Werner source of the E91 lab, S = 2√2 v for visibility v. The table gives the bound for several v. At v = 0.75 it is 0.0474 bits per run, at v = 0.9 it is 0.3072 and at v = 0.95 it is 0.4723. A bound of 0.3072 bits per run means about 3,256 rounds for each 1,000 bits, before any other losses. For a perfect source it is 1,000 rounds. The bound falls to zero at v = 1/√2 = 0.7071.",
        ],
        table: "cert",
      },
      {
        h: "What this requires",
        list: [
          "A Bell test in which the setting choices are random and the two sides cannot signal each other during a run. Real experiments close this by timing and distance, and the demands are severe, as the practical E91 guide describes.",
          "High detection efficiency. If undetected events are dropped, a local model can mimic the violation, and the entropy bound does not hold.",
          "A short random seed to choose the settings. The scheme expands randomness, it does not create it from nothing, though in the schemes I recall the output can be far longer than the seed.",
          "Finite-size corrections. The bound is asymptotic, and the lab’s run counts ignore them.",
          "Extraction. The certified min-entropy is a bound on the raw outputs, and they still have to be hashed down, as in the earlier guides.",
        ],
      },
      {
        h: "Where it stands",
        p: [
          "As I recall, experiments have demonstrated certified randomness with loophole-free setups, at low rates and with heavy laboratory equipment. I do not quote figures. The hype-cycle page on this site tracks the state of the field. For most applications simpler sources and extractors are used, and certification matters where a user cannot trust the device manufacturer.",
        ],
        callout: "A CHSH value S certifies about 1 − log₂(1 + √(2 − S²/4)) bits of min-entropy per run, as I recall it: zero at S = 2 and one bit at 2√2. The conditions are demanding.",
      },
    ],
    tryIt: [
      { label: "Lab, Certified randomness tab: slide S and read the bits per run", href: "/quantum-random-number-lab" },
      { label: "E91 and CHSH Key Distribution Lab", href: "/e91-qkd-lab" },
      { label: "Hype cycle: Certified randomness", href: "/hype-cycle/certified-randomness" },
    ],
    faq: [
      { q: "Is certified randomness the same as QKD?", a: "It uses the same Bell test but for a different goal: unpredictable output instead of a shared secret key." },
      { q: "Why does it need a seed?", a: "The settings of the Bell test must be chosen at random. That choice needs randomness, which the output then exceeds in length." },
      { q: "Can I trust the formula?", a: "It is recalled from the literature. Check the original before relying on it, especially for finite data." },
    ],
    related: ["what-statistical-tests-cannot-prove", "what-is-a-quantum-random-number-generator", "run-a-randomness-calculation-in-code"],
  },
  {
    slug: "run-a-randomness-calculation-in-code",
    title: "Run a randomness calculation in code",
    summary: "A NumPy and SciPy program computes the three tests on the NIST examples, runs the von Neumann extractor on biased bits and evaluates the CHSH entropy bound. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines the three tests from their formulas, uses the complementary error function and the regularised incomplete gamma function from SciPy, applies the pairing extractor to biased random bits, and evaluates the entropy bound for several CHSH values. It needs NumPy and SciPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: monobit example 0.109599, runs example 0.147232, block example 0.801252; von Neumann yields 0.2507, 0.2106 and 0.0896 at p = 0.5, 0.7 and 0.9 against 0.25, 0.21 and 0.09; output means near 0.5; certified min-entropy 0.0, 0.0825, 0.2676, 0.4928 and 1.0 at S = 2, 2.2, 2.5, 2.7 and 2.828.",
      },
      {
        h: "Reading the output",
        list: [
          "The three example p-values are the ones I recall from NIST SP 800-22, and the lab’s code gives the same to six digits.",
          "The extractor yields differ from p(1 − p) by less than 0.001, which is sampling noise at 400,000 bits, with a different random generator from the lab’s.",
          "The entropy values equal the lab’s Certified randomness tab at the same S.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Make the input sticky: repeat the previous bit with chance 0.7, apply the extractor and run the runs test on the output. It should fail.",
          "Replace the sign convention in the frequency test by counting ones, and confirm the same p-value.",
          "Compute min-entropy for p = 0.7 and the safe hashed length for 1,000 raw bits with a safety margin of 2^−64. The lab’s table gives 386.",
          "Check that p(1 − p) is below the Shannon entropy over a grid of p.",
        ],
        p: [
          "The program uses a pseudo-random generator to make biased bits. That is fine for testing the arithmetic, and it is not a quantum random source.",
        ],
        callout: "A short NumPy and SciPy program reproduces the lab’s test p-values, extractor yields and entropy bound.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Tests and Certified randomness tabs", href: "/quantum-random-number-lab" },
      { label: "Guide: NIST-style statistical tests", href: "/quantum-random-number-lab/nist-style-statistical-tests" },
    ],
    faq: [
      { q: "Why does SciPy’s gammaincc match the block test?", a: "The block frequency p-value is the upper regularised incomplete gamma function, which is what gammaincc computes." },
      { q: "Is this suitable for generating keys?", a: "No. Use the operating system’s cryptographic generator for keys." },
      { q: "Can I run the real NIST suite?", a: "NIST publishes its suite. I did not run it here." },
    ],
    related: ["nist-style-statistical-tests", "certified-randomness-from-bell-tests", "von-neumann-and-randomness-extraction"],
  },
];
