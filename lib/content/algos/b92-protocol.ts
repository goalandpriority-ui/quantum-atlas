import type { Algorithm } from "../algorithmTypes";

export const b92ProtocolAlgorithm: Algorithm = {
  slug: "b92-protocol",
  name: "B92 Quantum Key Distribution (Two-State Protocol)",
  year: "1992",
  inventor: "Charles H. Bennett",
  category: "cryptography",
  speedupType: "none-proven",
  difficulty: 3,
  summary:
    "B92 is a quantum key distribution protocol in which Alice encodes each key bit in one of just two non-orthogonal states, and Bob keeps only the rounds where his measurement rules one state out for certain. It shows that two states are enough for secrecy in principle, but with single photons it is safe only while channel loss stays below a limit set by the overlap of the two states, or when a strong reference pulse is added.",
  problem:
    "Alice and Bob share an authenticated classical channel and an insecure quantum channel, and want to grow a shared random key that an eavesdropper, Eve, cannot know. BB84 does this with four states in two bases. Charles Bennett’s 1992 letter in Physical Review Letters showed that any two non-orthogonal states suffice in principle. The practical problem B92 must then solve is that non-orthogonal states can be told apart without error some of the time, at the price of losing the other rounds, so the protocol has to stop Eve from hiding those failures inside ordinary channel loss.",
  howItWorks:
    "Alice sends |ψ₀⟩ for bit 0 or |ψ₁⟩ for bit 1, with overlap s = |⟨ψ₀|ψ₁⟩| strictly between 0 and 1. Bob makes a measurement that is never wrong but often inconclusive: in Bennett’s version he tests at random whether the photon is orthogonal to |ψ₀⟩ or to |ψ₁⟩, and a pass proves the other state was sent; the optimal three-outcome measurement is conclusive with probability 1 − s. Bob announces which rounds were conclusive, never the results. A sample estimates the error rate, then error correction and privacy amplification follow as in BB84. Against loss-based attacks the channel transmittance must stay above 1 − s, or a monitored bright reference pulse must be added.",
  realWorldImpact:
    "B92 is better known as an idea than as a deployed system. It made clear that what protects a quantum key is non-orthogonality itself, and it gave the field its standard example of an attack built on unambiguous state discrimination. Los Alamos groups used it for free-space links of 950 m at night (1998) and about 1.6 km in daylight (2000), and the Raman Research Institute in Bengaluru reported a heralded-photon test in 2019; none produced a privacy-amplified key. Its descendants are the Tamaki–Koashi–Imoto and Tamaki–Lütkenhaus proofs, Koashi’s strong-reference proof and the SARG04 protocol.",
  relatedLearnSlug: "quantum-cryptography-lesson",
  lastUpdated: "December 27, 2026",
  overview: [
    "B92, named after Charles H. Bennett and the year 1992, is the smallest quantum key distribution (QKD) protocol: two quantum states, one bit per state, and a measurement that sometimes says “I cannot tell”. Its central quantity is the overlap s = |⟨ψ₀|ψ₁⟩| of the two signal states. The fraction of rounds that yield key, the noise it tolerates and the loss an eavesdropper can hide behind are all functions of s.",
    "The protocol rests on a basic fact of measurement: two pure states that are neither identical nor orthogonal cannot be identified every time without error. Ivanovic, Dieks and Peres showed that the best error-free measurement succeeds with probability 1 − s and admits failure otherwise. Bob uses that kind of measurement to build a key, and the same measurement is Eve’s best attack.",
    "This page works one fresh example throughout: polarisations 36.87° apart, so s = 0.8, simulated over 10,000 single photons. The Quantum Cryptography lesson treats the 45° case with |0⟩ and |+⟩; the smaller angle here shows the loss problem sharply, because s = 0.8 gives Eve a budget of 7.0 dB, about 35 km of standard fibre, before the protocol is open to her completely.",
  ],
  history: [
    "Bennett’s letter “Quantum cryptography using any two nonorthogonal states” appeared in Physical Review Letters on 25 May 1992. Its abstract, as listed by IBM Research, sets it against earlier schemes with four single-photon states or entangled pairs, states that any two non-orthogonal states suffice in principle, and describes an interferometric version with low-intensity coherent light, in which a dim pulse interferes with a bright reference pulse that Bob monitors.",
    "The weakness was understood early: the 2002 review by Gisin, Ribordy, Tittel and Zbinden notes that non-orthogonal states can be distinguished unambiguously at the cost of losses, so users of a two-state scheme must monitor the attenuation of their channel.",
    "Proofs came a decade later. Tamaki, Koashi and Imoto proved B92 unconditionally secure on a loss-free channel in 2003; Tamaki and Lütkenhaus extended the proof to lossy, noisy channels in 2004 for single photons; Koashi proved a strong-reference coherent-state protocol secure in 2004. In the same year Scarani, Acín, Ribordy and Gisin published SARG04, which they describe as a modified B92 with four sets of non-orthogonal states.",
  ],
  intuition: [
    "Take two polarisations 18.4° above and below horizontal, 36.87° apart, with overlap cos 36.87° = 0.8. A polariser at right angles to the first state never passes it, but passes the second with probability sin² 36.87° = 0.36. A photon that gets through proves the second state was sent; a photon that does not proves nothing. Rare certainty and frequent silence is the whole protocol.",
    "Eve cannot copy the photon, by the no-cloning theorem. If she always guesses, the best guessing measurement (the Helstrom measurement) is wrong 20% of the time at s = 0.8, and resending her guesses puts a 20% error rate into Bob’s key. If she measures like Bob, she is never wrong but conclusive only 20% of the time, and has nothing to forward on the other 80%.",
    "On a short link that silence betrays her. On a long link it does not: if Bob expects only 15% of photons to arrive, Eve can intercept them all, keep her conclusive 20% and forward as many as Bob expects. He sees the usual loss and no errors, and she knows every key bit.",
  ],
  steps: [
    "Agree on two states with overlap s strictly between 0 and 1, for example linear polarisations at an angle φ, with s = cos φ.",
    "For each round Alice draws a random bit a and sends |ψₐ⟩; a weak-pulse version also sends a bright reference pulse.",
    "Bob measures: Bennett’s two random tests are conclusive with probability (1 − s²)/2; the optimal three-outcome POVM with probability 1 − s. A weak-pulse receiver also checks that the reference arrived.",
    "Bob announces which rounds were conclusive, never the result. Both keep those bits as the raw key and compare the detection rate with what the channel should give.",
    "A random sample estimates the error rate. Under the Tamaki–Koashi–Imoto analysis the final key length is n_fil[1 − h(e_bit) − h(e_ph)], with n_fil the conclusive rounds, e_bit the bit error rate, e_ph a phase-error bound derived from it and h the binary entropy.",
    "Abort if errors are too high or, for single photons without a reference pulse, if transmittance has fallen to 1 − s or below.",
  ],
  workedExample: [
    "States 36.87° apart, s = 0.8. Bob’s optimal measurement has elements E₀ = |ψ₁⊥⟩⟨ψ₁⊥|/(1 + s), E₁ = |ψ₀⊥⟩⟨ψ₀⊥|/(1 + s) and E? = I − E₀ − E₁, where |ψ⊥⟩ is orthogonal to |ψ⟩. A NumPy check gives P(E₀ | ψ₀) = 0.2, P(E₀ | ψ₁) = 0 and eigenvalues 0 and 0.889 for E?, so it is a valid measurement. Bennett’s two-test version is conclusive 18% of the time.",
    "Honest run on an illustrative channel of transmittance η = 0.5 (3 dB, about 15 km at 0.2 dB/km): of 10,000 photons about 5,000 arrive and 1,000 give key bits, none wrong. A seeded simulation gave 5,066 arrivals and 1,011 key bits. BB84 would sift about 2,500, so B92 keeps 40% as much here.",
    "Attacked runs: at η = 0.5 Eve applies unambiguous discrimination to a fraction (1 − η)/s = 0.625 of the pulses, forwards her conclusive results and passes the rest through a lossless line. Bob still sees about 5,000 arrivals and no errors, yet Eve knows 25% of the key (simulation: 259 of 1,012). At η = 0.15, below 1 − s = 0.2, she attacks every pulse: the simulation gave 342 key bits, all known to her, no errors. Helstrom guessing on a lossless link gave 385 errors in 2,021 bits, 19.0%, and is caught at once.",
  ],
  complexity: [
    { label: "Quantum resources per round", value: "One photon or weak pulse in one of two fixed states; no entanglement and no basis switching at Alice." },
    { label: "Key bits per detected photon", value: "(1 − s²)/2 with Bennett’s two tests, 1 − s with the optimal POVM; 0.18 and 0.20 at s = 0.8, against 0.5 for BB84 (computed here)." },
    { label: "Loss for a complete attack", value: "Transmittance ≤ 1 − s, for single photons, no reference pulse and loss Eve can replace with a lossless line; 7.0 dB, about 35 km at 0.2 dB/km, at s = 0.8 (computed here)." },
    { label: "Key exposed at lower loss", value: "(1 − η)(1 − s)/(sη) of the raw key with no errors, same assumptions; 25% at η = 0.5, s = 0.8 (computed here)." },
    { label: "Noise tolerance with a full proof", value: "Depolarising rate p ≈ 0.034 loss-free, 0.023 at loss 0.2, 0.012 at loss 0.5, against 0.165 (11% bit errors) for BB84, as reported by Tamaki, Koashi, Imoto and Lütkenhaus." },
    { label: "Classical post-processing", value: "As BB84: sampling, error correction, privacy amplification, linear in the number of conclusive rounds." },
  ],
  hardwareNeeds: [
    "A source of two non-orthogonal states. The single-photon proofs assume true single photons; heralded down-conversion photons, as in the 2019 Bengaluru test, come closer than a laser. Weak laser pulses, as at Los Alamos, need a separate analysis such as Koashi’s strong-reference proof.",
    "Bob needs two randomly chosen tests (often passive, with a beam splitter) or a three-outcome measurement built from a polarisation-dependent filter and an ordinary measurement. The Tamaki–Lütkenhaus proof also assumes a detector that tells one photon from none or several, a known and stable channel transmittance, and, per the Gisin review, controlled polarisation-dependent loss.",
  ],
  applications: [
    "Teaching and analysis: the standard example of a key resting on non-orthogonality alone, and of how unambiguous discrimination plus loss breaks a protocol that is secure on a lossless channel.",
    "Short links with a simple passive receiver: Los Alamos used B92 for its 1998 and 2000 free-space systems (the 2000 one with no active polarisation switching elements), and the Raman Research Institute used it in 2019 as the first protocol run with its qkdSim toolkit.",
    "A design pattern: SARG04 applies B92-style sifting to BB84 hardware to resist photon-number-splitting attacks, and strong-reference coherent-state schemes descend from Bennett’s interferometric proposal.",
  ],
  limitations: [
    "Loss: with single photons and no reference pulse, an eavesdropper who can replace lossy fibre by a lossless line learns part of the key with no errors at any loss, and all of it once transmittance reaches 1 − s (7.0 dB at s = 0.8).",
    "Noise: Tamaki and Lütkenhaus report a tolerable depolarising rate of about 0.034 loss-free, against 0.165 for BB84 and 0.1905 for six-state, because B92’s phase-error estimate is weaker. On this page’s model that is an observed bit error rate of at most 5.8% at s = 0.8 and 4.3% at s = 0.707.",
    "The overlap is a compromise: Tamaki, Koashi and Imoto describe a trade-off between accuracy of phase-error estimation and robustness to noise, and the optimal value appears only as a graph in the Tamaki–Lütkenhaus paper.",
    "No B92 experiment found for this page reports a privacy-amplified key: the Los Alamos papers state that privacy amplification was not implemented, and the 2019 Bengaluru paper reports sifted key and simulates no eavesdropper.",
  ],
  misconceptions: [
    "“Fewer states means a simpler, equally strong protocol.” Two states suffice on an ideal lossless channel, but B92 tolerates far less loss and noise than BB84, whose extra states let it estimate phase errors well.",
    "“If Bob sees no errors, nobody listened.” An unambiguous-discrimination attack causes no errors at all; it shows up only as missing photons, which a lossy link can hide.",
    "“Bob always gets 25% conclusive results.” That is the 45° case with Bennett’s two tests. In general it is (1 − s²)/2, or 1 − s with the optimal POVM.",
    "“B92 has never been proved secure.” Unconditional proofs exist for single photons (2003, 2004) and for a strong-reference coherent-state scheme (2004). The attacks apply to lossy channels without those safeguards.",
  ],
  howItCompares: [
    "Against BB84: B92 keeps 1 − s or (1 − s²)/2 of detected photons instead of 1/2, tolerates far less noise and has a loss limit that ideal single-photon BB84 lacks, but its receiver can be simpler. The BB84 page covers the four-state protocol and its finite-key analysis.",
    "Against six-state and E91: the six-state protocol adds a basis to raise the error threshold to 12.7%, the opposite direction from B92; E91 replaces prepared states with entangled pairs and a Bell test, an idea the device-independent QKD page takes further.",
    "Against SARG04 and decoy states: for weak laser pulses the practical answers became decoy-state BB84 and SARG04’s B92-style sifting, which its authors report moves the critical attenuation to 25.6 dB at μ = 0.2, about twice BB84’s 13 dB at μ = 0.1 in their model.",
  ],
  whyItMatters: [
    "B92 isolates the one ingredient that makes QKD possible, the impossibility of perfectly distinguishing non-orthogonal states, and shows what happens when it is the only ingredient. Its weakness taught the field to treat loss as something an eavesdropper controls, an idea behind photon-number-splitting attacks, decoy states and measurement-device-independent designs.",
    "It also puts two optimal measurements side by side: Helstrom’s, which always guesses, and the Ivanovic–Dieks–Peres measurement, which never errs. At s = 0.8 both give 0.2, so a noisy attack and a lossy attack can be compared on equal terms.",
  ],
  faq: [
    { q: "What is the B92 protocol in simple terms?", a: "Alice sends one of two overlapping polarisations, one for 0 and one for 1. Bob uses a test that is never wrong but usually gives no answer, and they keep only the answered rounds. With polarisations 36.87° apart, the best test answers in 20% of the rounds that reach Bob." },
    { q: "Why does B92 need only two states when BB84 uses four?", a: "Secrecy comes from non-orthogonality, and two states already have it, as Bennett showed in 1992. BB84’s extra states give a better estimate of what Eve could know, which is why it tolerates about 11% bit errors and B92 much less." },
    { q: "Is B92 secure?", a: "Under conditions. It has unconditional proofs for a loss-free channel (Tamaki, Koashi, Imoto, 2003) and for lossy, noisy channels with single photons and photon-number-resolving detection (Tamaki, Lütkenhaus, 2004). Without them, and without a monitored reference pulse, Eve can learn the whole key without errors once transmittance falls to 1 − s." },
    { q: "How does the B92 key rate compare with BB84?", a: "Per detected photon B92 keeps 1 − s bits with the optimal measurement and (1 − s²)/2 with Bennett’s tests, against 0.5 sifted bits for BB84: 0.20 and 0.18 at s = 0.8. After privacy amplification the gap grows, because B92’s phase-error bound is weaker." },
    { q: "Why is channel loss such a problem for B92?", a: "Eve can measure in a way that is never wrong but conclusive only with probability 1 − s, and forward only her conclusive results; Bob reads the gaps as ordinary loss. At s = 0.8 she can do this on every pulse once loss reaches 7.0 dB, and on part of the traffic before that, learning 25% of the key at 3 dB." },
    { q: "What is the difference between B92 and SARG04?", a: "SARG04 keeps BB84’s four states and measurements, but Alice announces a pair of non-orthogonal states containing the one she sent, and Bob keeps the bit only when his result rules one out. Its authors call it a modified B92, built to resist photon-number-splitting attacks on weak pulses." },
    { q: "Has B92 been built?", a: "In research systems: Los Alamos free-space links over 950 m at night (1998, about 1.5% bit error rate) and about 1.6 km in daylight (2000, 5.3% average), and a 2 m heralded-photon test at the Raman Research Institute (2019, 51 kbit/s sifted, 4.79% error rate). None reported a privacy-amplified key." },
  ],
  related: ["bb84-protocol", "kitaev-six-state-protocol", "e91-protocol", "device-independent-qkd", "mdi-qkd", "continuous-variable-qkd"],
  lessonLinks: [
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "vectors-and-inner-products", title: "Vectors and Inner Products" },
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "project-bb84-simulation-with-noise", title: "Project: A BB84 Simulation with Noise" },
  ],
  termLinks: [
    { slug: "povm", title: "POVM (Positive Operator-Valued Measure)" },
    { slug: "quantum-key-distribution", title: "Quantum Key Distribution" },
    { slug: "no-cloning-theorem", title: "No-Cloning Theorem" },
    { slug: "coherent-state", title: "Coherent State" },
    { slug: "decoy-state", title: "Decoy State" },
  ],
};
