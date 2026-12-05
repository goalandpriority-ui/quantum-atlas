export const E91_REVIEWED = "December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "pairs" | "eve" | "rates" | "stats";
};

export type E91Guide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Ekert, “Quantum cryptography based on Bell’s theorem”, Physical Review Letters (1991)", note: "The original proposal. Cited from memory.", href: "/research/ekert-quantum-cryptography-bell-1991" },
  { label: "J. Clauser, M. Horne, A. Shimony and R. Holt, “Proposed experiment to test local hidden-variable theories” (1969)", note: "The CHSH inequality. Cited from memory." },
  { label: "B. Tsirelson, “Quantum generalizations of Bell’s inequality” (1980)", note: "The 2√2 bound on the CHSH value. Cited from memory." },
  { label: "A. Acín, N. Brunner, N. Gisin, S. Massar, S. Pironio and V. Scarani, “Device-independent security of quantum cryptography against collective attacks” (2007)", note: "Source of the device-independent rate bound used here, as I recall it." },
  { label: "S. Pironio et al., “Device-independent quantum key distribution secure against collective attacks”, New Journal of Physics (2009)", note: "Treats the CHSH-based bound and the noise threshold. Cited from memory." },
  { label: "P. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "Source of the 1 − 2h(Q) rate. Cited from memory." },
  { label: "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres”, Nature (2015)", note: "Discussed on the research page of this site.", href: "/research/hensen-loophole-free-bell-test-2015" },
];

const DEMO = `import numpy as np
from math import pi, log2, sqrt

Z = np.array([[1, 0], [0, -1]]); X = np.array([[0, 1], [1, 0]]); I2 = np.eye(2)
def obs(t): return np.cos(t) * Z + np.sin(t) * X
def E(rho, a, b): return float(np.trace(rho @ np.kron(obs(a), obs(b))).real)

phi = np.array([1, 0, 0, 1]) / sqrt(2)
def werner(v): return v * np.outer(phi, phi) + (1 - v) * np.eye(4) / 4

A = [0, pi / 4, pi / 2]; B = [pi / 4, pi / 2, 3 * pi / 4]
def S(rho):
    return E(rho, A[0], B[0]) - E(rho, A[0], B[2]) + E(rho, A[2], B[0]) + E(rho, A[2], B[2])
def Q(rho):
    return ((1 - E(rho, A[1], B[0])) / 2 + (1 - E(rho, A[2], B[1])) / 2) / 2
def h(p): return 0.0 if p <= 0 or p >= 1 else -p * log2(p) - (1 - p) * log2(1 - p)

for v in (1.0, 0.9):
    r = werner(v)
    print("v", v, "S", round(S(r), 6), "2*sqrt2*v", round(2 * sqrt(2) * v, 6), "QBER", round(Q(r), 6))

# Eve measures Bob's qubit in the Z basis and resends
def collapse_bob(rho, t):
    out = np.zeros((4, 4))
    for s in (1, -1):
        P = np.kron(I2, (I2 + s * obs(t)) / 2)
        out = out + P @ rho @ P
    return out
e = collapse_bob(werner(1.0), 0.0)
print("full intercept in Z: S", round(S(e), 6), "QBER", round(Q(e), 6))

# key rate bounds as recalled from the literature
r = werner(0.95)
q, s = Q(r), S(r)
bb84 = max(0, 1 - 2 * h(q))
di = max(0, 1 - h(q) - h((1 + sqrt((s / 2) ** 2 - 1)) / 2))
print("v 0.95: QBER", round(q, 4), "S", round(s, 4), "1-2h(Q)", round(bb84, 4), "DI-style bound", round(di, 4))
`;

export const guides: E91Guide[] = [
  {
    slug: "what-is-e91-quantum-key-distribution",
    title: "What is E91 quantum key distribution?",
    summary: "E91 builds a secret key from entangled pairs and uses a Bell test to check them. This guide explains the setup, the three measurement angles and how rounds are sorted into key, test and discarded.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "In BB84, Alice prepares single qubits and sends them to Bob. In E91, proposed by Artur Ekert in 1991 (cited from memory), nobody prepares anything. A source emits entangled pairs and sends one qubit of each pair to Alice and the other to Bob. Each measures their own qubit. If they pick the same measurement direction, entanglement makes their results agree, and those agreeing bits become the secret key.",
          "The difference is in how the channel is checked. In E91 the pairs themselves carry the proof that nobody has tampered with them. Alice and Bob use some of their rounds to run a Bell test, and a violation of the Bell inequality is evidence that the correlations are quantum and so not known in advance to anyone else.",
        ],
      },
      {
        h: "Three angles each",
        p: [
          "The version described here is the one commonly used to explain E91, as I recall it. Alice measures at one of 0°, 45° or 90°. Bob measures at one of 45°, 90° or 135°. All angles lie in the X-Z plane of the qubit, and the measurement at angle θ asks the question cos θ Z + sin θ X. Each side picks its angle at random for every pair.",
          "The lab computes the correlation E for each of the nine combinations exactly, as the average of the product of the two outcomes, each being +1 or −1. For the perfect pair |00⟩ + |11⟩ (normalised) the correlation is cos(a − b), where a and b are the two angles. The table shows the nine values.",
        ],
        table: "pairs",
      },
      {
        h: "Sorting the rounds",
        list: [
          "Key rounds. Alice 45° with Bob 45°, and Alice 90° with Bob 90°. The angles match, E = 1, and the bits agree. These two combinations are 2 of 9, or 22.2% of the rounds.",
          "Test rounds. Alice 0° or 90° with Bob 45° or 135°. These four combinations enter the CHSH value, covered in the next guide. They are 4 of 9, or 44.4%.",
          "Discarded. The remaining three combinations are not used. That is 3 of 9, or 33.3%.",
        ],
        p: [
          "A simulated run of 90,000 rounds in the lab sorted them as 22.2%, 44.4% and 33.4%, as expected, and the key bits had no errors for a perfect source.",
          "After the quantum phase, Alice and Bob announce their angles for every round over an ordinary public channel, without revealing outcomes. That tells them which rounds are which. They then publish the outcomes of the test rounds and compute S. If S is high enough, they keep the key rounds, correct the errors that remain and shrink the key to remove what an eavesdropper might know.",
        ],
        callout: "E91: an entangled source, three random angles on each side, 2/9 of the rounds make key, 4/9 test the pairs with a Bell inequality, 3/9 are thrown away.",
      },
      {
        h: "What stays the same as BB84",
        list: [
          "An authenticated classical channel is still needed for the angle announcements and for error correction.",
          "Error correction and privacy amplification are still needed. The lab computes the asymptotic key fraction but does not implement them.",
          "Practical difficulties, such as loss and detector flaws, remain. The last practical guide discusses them briefly.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: read the nine correlations and their roles", href: "/e91-qkd-lab" },
      { label: "Algorithm: E91 protocol", href: "/algorithms/e91-protocol" },
      { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    ],
    faq: [
      { q: "Why do matching angles give equal bits?", a: "For the state used here the two outcomes agree with certainty whenever both sides measure along the same direction in the X-Z plane." },
      { q: "Why throw away a third of the rounds?", a: "Those combinations are neither equal-angle key pairs nor part of the CHSH sum. A protocol with biased angle choices can waste less." },
      { q: "Is E91 equivalent to BB84?", a: "In the ideal case, as I recall, an entanglement-based protocol can be mapped onto a prepare-and-measure one. The practical difference is where the source sits and what is trusted." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "noisy-pairs-werner-states-and-error-rates", "eavesdropping-intercept-and-resend"],
  },
  {
    slug: "bell-inequalities-and-the-chsh-value",
    title: "Bell inequalities and the CHSH value",
    summary: "The CHSH value S is at most 2 for any local classical model and reaches 2√2 for entangled pairs. This guide checks both bounds numerically and shows which four setting pairs enter S.",
    minutes: 9,
    sections: [
      {
        h: "The classical bound",
        p: [
          "Suppose each pair carries pre-agreed answers. Alice has an answer for each of her two test angles, a0 and a1, each +1 or −1. Bob has b0 and b1. Whatever the angle choice, their results are those stored values. Combine four correlations into one quantity, a0 b0 + a0 b1 + a1 b0 − a1 b1. Factor it as a0 (b0 + b1) + a1 (b0 − b1). Since b0 and b1 are ±1, either their sum is zero or their difference is, and the other term is ±2. So the whole quantity is always +2 or −2.",
          "The lab confirms this by running through all 16 combinations of stored answers. Every one gives ±2, and the largest is 2. Averages over many pairs, with the stored answers varying from pair to pair, cannot exceed 2 either, because an average cannot exceed its largest term. This is the CHSH inequality, S ≤ 2, for any local model.",
        ],
        formula: ["S = a0 b0 + a0 b1 + a1 b0 − a1 b1 = a0 (b0 + b1) + a1 (b0 − b1)  =  ±2"],
      },
      {
        h: "The quantum value",
        p: [
          "For the entangled pair, the correlation between measurements at angles a and b is E = cos(a − b). In this lab’s settings, Alice’s two test angles are 0° and 90° and Bob’s are 45° and 135°. The four correlations are cos 45° = 0.7071, cos 135° = −0.7071, cos 45° = 0.7071 and cos 45° = 0.7071. With the sign of the second term flipped, as in the definition of S, all four contribute +0.7071, and S = 4 × 0.7071 = 2.8284 = 2√2.",
          "That is more than 2, and it is as high as quantum mechanics allows. Tsirelson showed in 1980 that 2√2 is the maximum for quantum states (cited from memory). The lab searched 200,000 random choices of four angles on the perfect pair, and the largest value it found was 2.8258, below 2.8284 and approaching it, with none above.",
        ],
        formula: ["E(a, b) = cos(a − b)", "S = E(0°,45°) − E(0°,135°) + E(90°,45°) + E(90°,135°) = 2√2 ≈ 2.8284"],
      },
      {
        h: "What a violation tells you",
        p: [
          "If the measured S is above 2, the data cannot come from stored answers. That rules out a local hidden-variable explanation, which includes the picture in which an eavesdropper, or the source, already knows what each outcome will be. This is why the Bell test is useful for key distribution. The key bits are produced by measurements that, according to the data, were not predetermined.",
          "The test is statistical. S is estimated from a finite number of rounds, so it carries an error bar, and the fourth guide shows how many rounds are needed. It is also only as good as its assumptions: that Alice and Bob’s choices of angle are really random and that the two sides cannot signal each other. Real Bell tests close further loopholes, a topic in the practical guide.",
        ],
      },
      {
        h: "What S does not tell you",
        list: [
          "S above 2 shows non-local correlations. It does not by itself give a secure key. Key rates need the error rate on the key pairs too.",
          "S below 2 does not prove an attack. Plain noise lowers S as well.",
          "The value 2√2 needs perfect pairs and perfect detectors. The lab’s Werner source lowers it in proportion, as the next guide shows.",
        ],
        callout: "Stored answers give S = ±2 for all 16 combinations. Entangled pairs give 2√2 = 2.8284. Random angle searches never exceeded it.",
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: set v = 1 and read S", href: "/e91-qkd-lab" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer/bell-inequality-and-chsh" },
      { label: "Calculator: CHSH Bell test", href: "/calculators/chsh-bell-test-calculator" },
    ],
    faq: [
      { q: "Why the minus sign in S?", a: "One of the four correlations is negative for these angles. The sign in the definition makes all four contribute positively, which gives the largest value." },
      { q: "Is 2√2 reached in real experiments?", a: "Not exactly. Real pairs and detectors are imperfect, and published values are lower. I do not give specific figures here." },
      { q: "Does a violation prove quantum mechanics?", a: "It rules out local hidden-variable models under the test’s assumptions. It is consistent with quantum predictions." },
    ],
    related: ["what-is-e91-quantum-key-distribution", "noisy-pairs-werner-states-and-error-rates", "sampling-statistics-how-many-rounds"],
  },
  {
    slug: "noisy-pairs-werner-states-and-error-rates",
    title: "Noisy pairs: Werner states and error rates",
    summary: "A source that emits a perfect pair with chance v and white noise otherwise has S = 2√2 v and an error rate (1 − v)/2. This guide derives both and shows where key becomes impossible.",
    minutes: 9,
    sections: [
      {
        h: "The noise model",
        p: [
          "A Werner state mixes the perfect pair with white noise, the completely random state of two qubits. With a fraction v of perfect pair and 1 − v of noise, every correlation is multiplied by v, because the white noise has no correlation in any direction. The perfect pair gives E = cos(a − b), so the Werner state gives v cos(a − b). The lab checks this against its exact density-matrix calculation for 20 random angle pairs.",
          "Two things follow. The CHSH value scales, S = 2√2 v. And on the key pairs, where the angles match, E = v, so the chance that the two bits differ is (1 − v)/2. That is the error rate Q. The lab’s exact results confirm both for v = 0, 0.3, 0.7071, 0.9 and 1.",
        ],
        formula: ["E(a, b) = v cos(a − b)", "S = 2√2 v,       Q = (1 − v)/2"],
      },
      {
        h: "When is there a violation?",
        p: [
          "S exceeds 2 when v is above 1/√2 = 0.7071. At that point the error rate is Q = 14.6%, which is far too high to give any key. So a Bell violation can exist long before key distribution is possible. The question for the key is the rate formula.",
          "The simplest asymptotic rate is 1 − 2h(Q), where h is the binary entropy. It is the Shor–Preskill rate for BB84, and I use it here as a stand-in for the key pairs (cited from memory). It reaches zero at Q = 11.0%, which on this source is v = 0.780. In the lab, the threshold comes from bisection on the exact S and Q, and gives v = 0.77994.",
        ],
        table: "rates",
      },
      {
        h: "Reading the table",
        list: [
          "At v = 0.95, S = 2.687 and Q = 2.5%. The BB84-style fraction is 0.663 per sifted bit. Only 2/9 of the rounds are key rounds, so per round that is about 0.147, this page’s own arithmetic.",
          "At v = 0.90, S = 2.546 and Q = 5%. The fraction falls to 0.427.",
          "At v = 0.86, Q = 7%. The BB84-style fraction is 0.268 but the device-independent bound, discussed in the sixth guide, is near zero.",
        ],
        p: [
          "None of this includes error-correction inefficiency, finite-size effects or detector flaws. They would lower every number.",
        ],
        callout: "Werner source: S = 2√2 v and Q = (1 − v)/2. S passes 2 at v = 0.707 (Q = 14.6%), but BB84-style key vanishes at v = 0.780 (Q = 11.0%).",
      },
    ],
    tryIt: [
      { label: "Lab, Pairs tab: slide v and watch S and Q", href: "/e91-qkd-lab" },
      { label: "Calculator: QKD key rate and distance", href: "/calculators/qkd-key-rate-distance-calculator" },
    ],
    faq: [
      { q: "Is white noise realistic?", a: "It is a simple model for a source that sometimes fails to produce entanglement. Real sources also have loss, multi-pair emission and detector noise." },
      { q: "Why does the key-pair error rate use E = v?", a: "On the key pairs the angles agree, so cos(a − b) = 1 and the correlation is v. The probability of disagreement is (1 − v)/2." },
      { q: "Can Alice and Bob raise v?", a: "Only by improving the source and detectors, or by filtering. The protocol cannot create correlations that are not there." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "key-rate-and-device-independence", "eavesdropping-intercept-and-resend"],
  },
  {
    slug: "eavesdropping-intercept-and-resend",
    title: "Eavesdropping: intercept and resend",
    summary: "If Eve measures Bob’s qubits and resends them, S falls to √2 and cannot exceed 2. This guide computes the attack exactly, and shows why S and the key error rate have to be read together.",
    minutes: 9,
    sections: [
      {
        h: "The attack",
        p: [
          "Eve sits between the source and Bob. For a fraction f of the pairs she measures Bob’s qubit in a basis of her choice and sends on a fresh qubit prepared in the state she found. The pair is then no longer entangled. Alice’s qubit is correlated with a definite state of Bob’s, and the joint state is a classical mixture.",
          "The lab computes this exactly as a map on the density matrix. For a full intercept, f = 1, the CHSH value is 1.4142 = √2 in every basis tried. The lab scanned 3,600 basis angles and none gave more than 2. This is consistent with the general fact that a state with no entanglement cannot violate the inequality.",
        ],
      },
      {
        h: "Linear in the fraction",
        p: [
          "Intercepting a fraction f of the pairs gives a mixture of the untouched and attacked states, and both S and Q are linear in f. For the perfect source S falls from 2.8284 to 1.4142, and reaches 2 when f = 2 − √2 = 0.5858. The lab confirms the linearity for f = 0.37 to rounding error. So Eve can intercept up to 58% of the pairs in any basis before S falls to 2.",
          "The error rate depends on her basis. The table gives the values at f = 1 and at the point where S reaches 2.",
        ],
        table: "eve",
      },
      {
        h: "Read S and Q together",
        p: [
          "The test that matters compares S with what the observed Q would imply for pure noise, since Q = (1 − v)/2 and S = 2√2 v give S = 2√2 (1 − 2Q). Take Eve intercepting half the pairs in the Z basis. The lab gives S = 2.1213 and Q = 18.75%. Pure noise with the same S would have v = 0.75 and Q = 12.5%. The observed Q is higher, which flags something other than white noise.",
          "Now let Eve use the X basis for half the pairs. S is the same, 2.1213, but Q is 6.25%, lower than the 12.5% that noise would give. This attack hits the Bell test harder than it hits the key. A protocol that checked only Q would see 6.25% and might accept it. A protocol that checks S sees a value near the classical bound. This is why both are measured.",
        ],
        callout: "Any full intercept gives S = √2. S falls to 2 at f = 0.586. The error rate at that point is 22.0% for a Z attack and 7.3% for an X attack, so S and Q must both be checked.",
      },
      {
        h: "What this does not cover",
        list: [
          "This is one family of attacks. Eve can use other strategies, such as keeping her own entangled probe, and the key-rate formulas in the next guides are needed for those.",
          "The Eavesdropper tab can combine an attack with source noise, through its visibility slider, which applies the attack to a Werner state.",
          "Intercept and resend is the standard teaching attack. It is a baseline, not the strongest attack.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Eavesdropper tab: Z, then X basis, f = 0.5", href: "/e91-qkd-lab" },
      { label: "Myth: Quantum cryptography is unhackable", href: "/myths/quantum-cryptography-is-unhackable" },
    ],
    faq: [
      { q: "Why is S exactly √2 for every basis?", a: "The lab computes it and finds it numerically for all 3,600 angles scanned. I have not derived a closed form here." },
      { q: "Can Eve avoid disturbing S?", a: "Not entirely. Any attack that learns the outcomes with certainty makes the pair separable, and the test then fails. Partial attacks disturb it less and learn less." },
      { q: "Is S = 2 a safe place to stop?", a: "No. A key rate bound needs the full S and Q together. The next guides show how the two enter." },
    ],
    related: ["noisy-pairs-werner-states-and-error-rates", "key-rate-and-device-independence", "bell-inequalities-and-the-chsh-value"],
  },
  {
    slug: "sampling-statistics-how-many-rounds",
    title: "Sampling statistics: how many rounds?",
    summary: "S is estimated from finite rounds. This guide gives the standard error, checks it against 2,000-run simulations, and computes how many rounds are needed to show a violation.",
    minutes: 8,
    sections: [
      {
        h: "An estimate with an error bar",
        p: [
          "Each correlation is estimated as the average of ±1 results from the rounds that used that angle pair. With n rounds and a true correlation E, the average has variance (1 − E²)/n, since each result is +1 with chance (1 + E)/2. The four terms of S come from different rounds, so their variances add. With N rounds in total, each of the nine angle pairs is used about N/9 times.",
        ],
        formula: ["σ(Ŝ) = √( Σ over the four test pairs of (1 − E²) / (N/9) )"],
      },
      {
        h: "Checked by simulation",
        p: [
          "The lab simulated the whole protocol 2,000 times for four cases, with fixed seeds. The table compares the observed spread of the estimate with the formula. The ratios of simulated to predicted spread are 0.995, 0.999, 0.985 and 1.029. A spread estimated from 2,000 trials is itself uncertain by about 1.6%, so these agree to within about 3%. The mean of the estimates matches the exact S in every row, and none of the 8,000 runs gave an estimate of 2 or less.",
        ],
        table: "stats",
      },
      {
        h: "How many rounds to show a violation",
        p: [
          "To be z standard errors above 2, solve S − 2 = z σ. With the perfect pair, where each (1 − E²) is 0.5, the rounds needed are N = 9 × 2 × (z / 0.8284)². For z = 3 that is 237. The lab’s table above gives 237 for v = 1, 377 for v = 0.95, 648 for v = 0.90 and 1,092 for v = 0.86. It grows quickly as S approaches 2.",
          "The lab checked the formula at v = 0.95 (377 rounds) and v = 0.90 (648 rounds) with 2,000 runs each. In each case 2 runs, 0.1%, had an estimate at or below 2, close to the 0.135% that a three-sigma one-sided test would give for a normal distribution.",
        ],
        table: "rates",
      },
      {
        h: "What the count leaves out",
        list: [
          "It is the count for the violation test only. Key needs error correction and privacy amplification, and with finite data they remove more. The lab does not compute finite-key rates.",
          "It treats the rounds as independent and identically distributed. A real security proof has to handle an adversary who can make rounds depend on each other.",
          "It uses the normal approximation. At a few hundred rounds the tails are not exactly normal, and exact binomial bounds are more careful.",
        ],
        callout: "Standard error of S: √(Σ(1 − E²)/(N/9)) over the test pairs. About 237 rounds show a three-sigma violation for a perfect source, 648 at v = 0.90.",
      },
    ],
    tryIt: [
      { label: "Lab, Protocol run tab: run N = 500, then N = 20,000, compare Ŝ ± σ", href: "/e91-qkd-lab" },
      { label: "Lab, Key rate tab: change the confidence level", href: "/e91-qkd-lab" },
    ],
    faq: [
      { q: "Why does the spread not depend on the key rounds?", a: "Only the four test pairs enter S, so only those rounds matter for this estimate." },
      { q: "Can I use fewer rounds?", a: "Yes, with less confidence. Two standard errors need fewer rounds and give about a 2.3% chance of a false pass in the normal approximation." },
      { q: "Is the 3σ count a guarantee?", a: "No. It is the round count at which the expected estimate sits three standard errors above 2. About one run in 740 would still fall at or below 2 under a normal approximation." },
    ],
    related: ["bell-inequalities-and-the-chsh-value", "key-rate-and-device-independence", "run-an-e91-simulation-in-code"],
  },
  {
    slug: "key-rate-and-device-independence",
    title: "Key rate and device independence",
    summary: "Two asymptotic key-rate formulas, a BB84-style one that trusts the devices and a device-independent bound that uses S, evaluated on a Werner source with their thresholds. Formulas are recalled from the literature, not proved here.",
    minutes: 9,
    sections: [
      {
        h: "Two questions",
        p: [
          "After the quantum phase, Alice and Bob must shrink their raw key to what is secret. How much they can keep depends on what they trust. If they trust that their devices behave as modelled, the error rate on the key pairs is enough, and the BB84 formula 1 − 2h(Q) applies, as I recall from Shor and Preskill. If they trust nothing about the devices except that the two sides cannot signal each other, the Bell value S is the evidence of secrecy.",
          "For the second case, my recollection of the literature on collective attacks (Acín et al. 2007, Pironio et al. 2009) is the bound 1 − h(Q) − h((1 + √((S/2)² − 1))/2). The last term bounds what Eve can know, using only S. At S = 2 it equals 1 and the rate is 0 or lower. At S = 2√2 it is zero, leaving 1 − h(Q). I have not re-derived the bound, and I did not open the papers while writing this.",
        ],
        formula: ["trusted devices:    r = 1 − 2h(Q)", "device-independent:   r = 1 − h(Q) − h( (1 + √((S/2)² − 1)) / 2 )"],
      },
      {
        h: "Evaluated on a Werner source",
        p: [
          "Insert S = 2√2 v and Q = (1 − v)/2. The first formula reaches zero at v = 0.780, where Q = 11.0%. The second reaches zero at v = 0.857, where Q = 7.15%. The latter agrees with the threshold of about 7.1% that I recall for this kind of source in the literature, which is a useful sanity check on my recollection of the formula, not a proof of it.",
          "The table shows both values for several visibilities. At v = 0.95 they are 0.663 and 0.539 per sifted bit. The gap is the price of not trusting the devices, and it widens as the noise grows.",
        ],
        table: "rates",
      },
      {
        h: "Per round, not per sifted bit",
        p: [
          "In this protocol only 2/9 of the rounds are key rounds, so the rate per round is 2/9 of the figure per sifted bit. At v = 0.95 that is about 0.147 for the first formula and 0.120 for the second, my own arithmetic. Protocols designed for device independence use, as I recall, unequal angle probabilities so that nearly all rounds make key and only a few test. This lab does not model that.",
        ],
      },
      {
        h: "What these numbers do and do not mean",
        list: [
          "Both are asymptotic rates, for infinitely many rounds. A finite run needs smaller keys. The previous guide shows the sample sizes already needed for the test alone.",
          "The device-independent bound is for collective attacks, as I recall. Security against general attacks is a separate result, with its own conditions.",
          "Real device-independent systems need high detection efficiency, which is hard to reach with photons. Treat the 7.15% threshold as an ideal-case figure.",
          "None of this includes error correction overhead beyond the entropy term.",
        ],
        callout: "Trusted devices: key until Q = 11.0% (v = 0.780). Device-independent bound: key until Q = 7.15% (v = 0.857), as these formulas are recalled. Per round, multiply by 2/9 in this protocol.",
      },
    ],
    tryIt: [
      { label: "Lab, Key rate tab: compare the two curves", href: "/e91-qkd-lab" },
      { label: "Algorithm: Device-independent QKD", href: "/algorithms/device-independent-qkd" },
      { label: "Future: QKD", href: "/future/qkd-future" },
    ],
    faq: [
      { q: "Is E91 device-independent?", a: "The protocol as described can be analysed in a device-independent way. A security proof needs specific conditions, and the lab’s numbers are not a proof." },
      { q: "Why is the device-independent threshold lower?", a: "It must bound Eve’s knowledge using only S, so the whole error budget is tighter." },
      { q: "Can I trust the formulas on this page?", a: "They are recalled from the literature and checked only for consistency, such as the 7.1% threshold. Check the papers before relying on them." },
    ],
    related: ["noisy-pairs-werner-states-and-error-rates", "sampling-statistics-how-many-rounds", "practical-e91-systems-and-loopholes"],
  },
  {
    slug: "practical-e91-systems-and-loopholes",
    title: "Practical E91 systems and loopholes",
    summary: "What stands between the lab’s ideal model and real entanglement-based key distribution: loss, detection loopholes, source flaws and the demands of loophole-free Bell tests. Written from memory, with no figures.",
    minutes: 8,
    sections: [
      {
        h: "What the lab assumes",
        list: [
          "Every pair arrives and every qubit is detected. Real links lose photons, and detectors miss some of what arrives.",
          "The source emits exactly one pair at a time. Real sources sometimes emit several.",
          "Alice and Bob’s angle choices are truly random and the devices cannot influence each other.",
          "The only noise is white noise of visibility v.",
        ],
      },
      {
        h: "Loss and the detection loophole",
        p: [
          "If a detector only fires for some of the pairs, a local model can in principle exploit which pairs it chooses to count, and fake a violation. This is the detection loophole. In key distribution it also means that a protocol which simply discards undetected rounds is not safe in a device-independent sense, unless detection efficiency is high enough. The threshold depends on the setup and I do not quote one. Photon links lose a large share of photons over long distances, which is why the efficiency requirement is a main practical obstacle for device-independent schemes.",
        ],
      },
      {
        h: "Loophole-free tests",
        p: [
          "A Bell test that closes the main loopholes at once needs high detection efficiency and also a separation between the two sides large enough that no signal could travel between them in the time of a measurement, with random angle choices made in that time. The 2015 experiment with electron spins in diamond, separated by about a kilometre, is the landmark, as I recall (see the research page). Such experiments produce few events and are not key distribution systems.",
        ],
      },
      {
        h: "Entanglement over distance",
        p: [
          "Satellite experiments have distributed entangled photon pairs to ground stations far apart, and reported violations of Bell inequalities and key generation, as I recall from the literature. I do not quote distances or rates, since I have not opened the papers. The research pages on this site track what has been published.",
          "Compared with prepare-and-measure schemes, entanglement-based ones need a source that is trusted, or at least modelled, unless a device-independent analysis is used, and they usually give a lower rate in practice.",
        ],
      },
      {
        h: "How to read a claim",
        list: [
          "Is the security argument for trusted devices, or device-independent? The assumptions differ greatly.",
          "Does the quoted rate include finite-size effects and error correction?",
          "Were the angle choices random, and was the separation enough for the claimed loophole?",
          "Is the rate measured over a real link, or computed from a model like this lab’s?",
        ],
        callout: "The lab is an ideal model. Loss, multi-pair emission, detector flaws and finite data each lower the numbers, and a device-independent claim needs much higher detection efficiency than the other kinds.",
      },
    ],
    tryIt: [
      { label: "Research: Loophole-free Bell test (2015)", href: "/research/hensen-loophole-free-bell-test-2015" },
      { label: "Research: Satellite-to-ground QKD (2017)", href: "/research/liao-satellite-to-ground-qkd-2017" },
      { label: "Learn: Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    ],
    faq: [
      { q: "Why not just use E91 everywhere?", a: "Prepare-and-measure schemes, such as BB84 with decoy states, are simpler and give higher rates in practice. Entanglement-based schemes matter for networks and for device-independent ideas." },
      { q: "Is satellite entanglement E91?", a: "It uses the same idea of entangled pairs with a Bell-type check. The details of protocols differ between experiments." },
      { q: "What is a loophole?", a: "A gap in the assumptions of a test through which a local model could still explain the data." },
    ],
    related: ["key-rate-and-device-independence", "eavesdropping-intercept-and-resend", "what-is-e91-quantum-key-distribution"],
  },
  {
    slug: "run-an-e91-simulation-in-code",
    title: "Run an E91 simulation in code",
    summary: "A short NumPy program builds the entangled pair and a Werner state, computes the CHSH value and error rate, applies an intercept attack and evaluates the two rate formulas. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the observable at each angle as a 2×2 matrix, takes the Kronecker product for the two sides, and gets each correlation as a trace against the density matrix. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: v = 1 gives S = 2.828427 and QBER 0; v = 0.9 gives S = 2.545584 (equal to 2√2 × 0.9) and QBER 0.05; a full Z-basis intercept gives S = 1.414214 and QBER 0.375; at v = 0.95 the QBER is 0.025, S = 2.687, 1 − 2h(Q) = 0.6627 and the device-independent bound 0.5391. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "S = 2√2 v and QBER = (1 − v)/2 hold exactly for the Werner source.",
          "A full intercept gives S = √2, below the classical bound 2, and a key error rate of 37.5% for a Z-basis attacker.",
          "The two key-rate formulas at v = 0.95 give 0.6627 and 0.5391, the same as the lab’s table.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the Z-basis collapse by X (angle π/2) and confirm the error rate 12.5%.",
          "Mix the attacked and untouched states with a fraction f and confirm that S is linear in f, reaching 2 at f = 0.5858.",
          "Search random angles for four settings and confirm that S never exceeds 2.828.",
          "Sample outcomes from the joint probabilities and estimate S from a few hundred rounds. Repeat and compare the spread with the formula in the fifth guide.",
        ],
        p: [
          "The program works with exact probabilities, not samples. The lab’s Protocol run tab does the sampling, with a seeded random generator, and the fifth guide explains how its estimates scatter.",
        ],
        callout: "A short NumPy program reproduces the lab’s S, Q, attack and rate numbers.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Protocol run tab at v = 0.95", href: "/e91-qkd-lab" },
      { label: "Guide: Sampling statistics", href: "/e91-qkd-lab/sampling-statistics-how-many-rounds" },
    ],
    faq: [
      { q: "Why use real matrices?", a: "All measurement directions lie in the X-Z plane and the state has real entries, so no complex numbers are needed. The lab does the same." },
      { q: "Does this simulate photons?", a: "No. It is an exact two-qubit calculation with no loss, timing or detector model." },
      { q: "Is this a secure implementation?", a: "No. It computes statistics. A real system needs authentication, error correction, privacy amplification and a security proof." },
    ],
    related: ["sampling-statistics-how-many-rounds", "key-rate-and-device-independence", "bell-inequalities-and-the-chsh-value"],
  },
];
