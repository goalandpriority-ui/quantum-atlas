import type { Algorithm } from "../algorithmTypes";

export const quantumFingerprintingAlgorithm: Algorithm = {
  slug: "quantum-fingerprinting",
  name: "Quantum Fingerprinting",
  year: "2001",
  inventor: "Harry Buhrman, Richard Cleve, John Watrous and Ronald de Wolf",
  category: "foundational",
  speedupType: "exponential",
  difficulty: 3,
  summary: "Quantum fingerprinting replaces an n-bit string with a quantum state of about log₂ n qubits, so that a referee who receives two such states can decide, with small one-sided error, whether the two strings were equal. Buhrman, Cleve, Watrous and de Wolf proved in 2001 that this needs exponentially less communication than any classical protocol in the simultaneous message model without shared randomness, where messages of order √n bits are necessary.",
  problem: "Alice holds an n-bit string x and Bob holds an n-bit string y. They cannot talk to each other and share no random key. Each sends one message to a referee, who must output “equal” if x = y and “different” otherwise, with error at most ε on every input pair. This is equality in the simultaneous message passing (SMP) model of communication complexity, introduced by Andrew Yao in 1979. The cost is the length of the messages, not computing time. With private coins only, Newman and Szegedy proved that order √n bits are needed and Ambainis gave a protocol achieving that order.",
  howItWorks: "Both parties use a public error-correcting code E that stretches n bits into m = cn entries so that two different codewords agree in at most a fraction δ < 1 of positions. Alice prepares |h_x⟩ = (1/√m) Σᵢ |i⟩|Eᵢ(x)⟩, an equal superposition over positions labelled by codeword entries; for a binary code this takes ⌈log₂ m⌉ + 1 qubits, which is log₂ n + O(1). Bob does the same with y. Different strings give fingerprints with inner product at most δ; equal strings give identical fingerprints. The referee runs the controlled-swap comparison and answers “different” if the ancilla reads 1. Equal strings are never rejected, unequal ones are rejected with probability at least ½(1 − δ²), and k = O(log(1/ε)) copies per party bring the error below ε.",
  realWorldImpact: "Quantum fingerprinting has no commercial use. It gave one of the cleanest proven exponential separations between quantum and classical communication, and fingerprint states are one of the public-key families in Gottesman and Chuang’s 2001 quantum digital signature paper. Optical versions with weak coherent pulses, proposed by Arrazola and Lütkenhaus (2014), were run in fibre by Xu and coauthors (2015), Guan and coauthors (2016) and Zhong and coauthors (2021). Only the 2016 experiment reported beating a classical lower bound, and only for inputs of one to two gigabits.",
  lastUpdated: "December 29, 2026",
  overview: [
    "This page covers the 2001 protocol in which two parties compress long strings into logarithmically small quantum states that a third party can compare, and what followed from it. The comparison circuit, the controlled-swap or swap test, has its own page on this site with its derivation, shot budgets and hardware runs. Here the focus is on the states being compared: how fingerprints are built from codes, how many qubits and copies an error target needs, why classical messages cannot match them, and what the optical experiments showed.",
    "The result is a separation in communication, not in computing time, and it depends on the model. If Alice and Bob share a random key, classical fingerprints of O(log(1/ε)) bits already work, so the quantum saving is over classical protocols with private randomness only. The worked example, 16-bit strings encoded with a Reed–Solomon code over GF(16), shows that at small sizes the quantum message is longer than the string itself."
  ],
  history: [
    "Yao’s 1979 paper introduced the simultaneous message model. The bounded-error complexity of equality in it without shared randomness stayed open for nearly twenty years, as the Buhrman–Cleve–Massar–de Wolf review puts it, until Ambainis gave an O(√n)-bit protocol and Newman and Szegedy a matching Ω(√n) lower bound in 1996; Babai and Kimmel (1997) generalised the bound.",
    "Buhrman, Cleve, Watrous and de Wolf posted “Quantum fingerprinting” on arXiv on 1 February 2001; the Physical Review Letters version (volume 87, article 167902) was received on 19 April and appeared in the 15 October 2001 issue. Later theory mapped its limits: Gavinsky, Kempe and de Wolf (2006) showed fingerprinting fails for almost all functions, and Arrazola and Touchette (2016) gave a classical lower bound with explicit constants.",
    "The experimental line began with Arrazola and Lütkenhaus (arXiv 2013; Physical Review A 2014), who replaced qubits with trains of weak laser pulses read at a beam splitter. Xu and coauthors (2015) ran it on a modified commercial key-distribution system, Guan and coauthors (2016) used superconducting detectors, and Zhong, Xu, Lo and Qian (2021) added wavelength multiplexing."
  ],
  intuition: [
    "With a shared random key, equality is easy classically: both parties read the same random position of their codewords and the referee compares two bits. Without a key they cannot agree on a position. If each samples positions independently, the referee learns something only when their choices meet, and by a birthday-type effect that needs about √m samples from each side. That is the √n wall.",
    "A quantum fingerprint reports every position at once, in superposition. The state is not a list of m bits but a single vector in a space of dimension 2m, and Holevo’s theorem forbids reading x back out of it. Equality does not need x, only a comparison of two vectors, and interference estimates an inner product without learning either vector. The code makes any two different inputs, even ones differing in one bit, give nearly orthogonal vectors, so a constant number of comparisons suffices."
  ],
  steps: [
    "Fix a public code E from n bits to m entries in which distinct codewords agree in at most δm positions. The 2001 paper uses Justesen codes with m = cn, for which δ < 9/10 + 1/(15c) when c > 2 and n is large.",
    "Alice prepares |h_x⟩ = (1/√m) Σᵢ |i⟩|Eᵢ(x)⟩ and Bob prepares |h_y⟩. A signed variant, (1/√m) Σᵢ (−1)^Eᵢ(x) |i⟩, drops one qubit and suits codes whose distances sit near m/2.",
    "Each party sends k identical copies, with k set by the per-test error and the target ε.",
    "For each pair of copies the referee applies Hadamard, controlled swap and Hadamard to an ancilla and the two registers, then measures the ancilla; outcome 1 has probability ½ − ½|⟨h_x|h_y⟩|².",
    "The referee says “different” if any ancilla reads 1 and “equal” otherwise.",
    "Optionally, one projection of all 2k registers onto their symmetric subspace replaces the k tests and lowers the error to about √(πk)((1 + δ)/2)^2k."
  ],
  workedExample: [
    "Take n = 16 and read each string as four hexadecimal digits (c₀, c₁, c₂, c₃) in GF(16), built modulo x⁴ + x + 1. The string 0001 0010 0011 0100 becomes p_x(a) = 1 + 2a + 3a² + 4a³; its values at all 16 field elements form a Reed–Solomon codeword. Alice’s fingerprint (1/4) Σₐ |a⟩|p_x(a)⟩ uses four qubits for a and four for p_x(a): eight in all.",
    "Two different polynomials of degree at most 3 agree at no more than three points, so unequal fingerprints overlap r/16 with r ≤ 3, never above 0.1875. Flip only the last bit, to 0001 0010 0011 0101: the polynomials differ by a³, which vanishes only at a = 0, so the overlap is 1/16. One swap test on that pair passes with probability (1 + 1/256)/2 ≈ 0.50195; the worst pair passes with probability ≈ 0.5176, and seven tests bring the worst-case error to 0.00995. Each party sends 7 × 8 = 56 qubits.",
    "Enumerating all 65,535 nonzero difference polynomials gives 22,215 unequal pairs with overlap 0, 29,520 with 1/16, 5,400 with 2/16 and 8,400 with 3/16, so the seven-test error averaged over random unequal pairs is about 0.0083. Fifty-six qubits for 16-bit strings is worse than sending the strings; in the same code family, 209,728-bit strings need 32-qubit fingerprints and 512 qubits for both parties together, below the classical lower bound of about 756 bits in total. All are QuantumAtlas NumPy calculations."
  ],
  complexity: [
    { label: "Quantum message per party (Buhrman et al. 2001)", value: "O(log n · log(1/ε)) qubits, with no shared randomness or entanglement" },
    { label: "Quantum lower bound", value: "Ω(log n) qubits, since a k-qubit state can be written classically to exponential precision with O(k·2ᵏ) bits (Buhrman et al. 2001)" },
    { label: "Classical, private coins only", value: "Θ(√n) bits (Newman–Szegedy, Ambainis, 1996); at least about 1.66√n − 6.7 bits in total at ε = 0.01 (Arrazola–Touchette 2016)" },
    { label: "Classical, shared random key", value: "O(log(1/ε)) bits, independent of n: no quantum saving" },
    { label: "Per-test error", value: "At most (1 + δ²)/2 for overlap at most δ; one-sided" },
    { label: "Symmetrised test, k copies each", value: "About √(πk)((1 + δ)/2)^2k, against a lower bound ¼((1 + δ)/2)^2k for any test (Buhrman et al. 2001)" },
    { label: "Coherent-state version (Arrazola–Lütkenhaus 2014)", value: "O(n) optical modes, constant mean photon number |α|², ideal error at most exp(−2(1 − δ)|α|²)" },
    { label: "Worked example (illustration)", value: "n = 16, 8-qubit fingerprints, 7 tests for error ≤ 1%, 56 qubits per party (QuantumAtlas calculation)" }
  ],
  hardwareNeeds: [
    "A gate-based version needs each party to prepare a log-size superposition whose amplitudes depend on a codeword of length O(n), so local computation is polynomial in n even though the message is logarithmic. The referee needs two registers, an ancilla and a controlled swap per test. No gate-based run at a size where the quantum message beats the classical bound was found while preparing this page.",
    "The optical version sends m weak pulses whose phases follow the codeword; the referee interferes matching pulses on a beam splitter and watches the port that stays dark when phases agree. Mean photon number is constant in n, so dark counts, visibility and loss decide whether an advantage shows. Guan and coauthors report superconducting nanowire detectors with 45.6% efficiency and about 0.11 dark counts per second."
  ],
  applications: [
    "Equality testing in the simultaneous message model, the standard example of an exponential quantum saving in communication.",
    "Candidate public keys for quantum digital signatures: Gottesman and Chuang list fingerprint states as one of three key families and compare key copies with the swap test.",
    "Fibre experiments in quantum communication complexity, where transmitted information is compared with a classical bound."
  ],
  limitations: [
    "The advantage holds only against classical protocols without shared randomness; with a shared key classical equality costs O(log(1/ε)) bits.",
    "The saving is asymptotic. With the code family of the worked example, the quantum total drops below the explicit classical lower bound only between n ≈ 10⁴ and n ≈ 2 × 10⁵.",
    "Encoding is expensive: an O(n)-length codeword per party, and in optics O(n) time bins, which Arrazola and Lütkenhaus note makes the running time quadratically larger than a classical protocol with O(√n) modes.",
    "A fingerprint serves only for comparison: the test consumes it, it cannot be cloned, and x cannot be recovered from it.",
    "Gavinsky, Kempe and de Wolf show that for almost all Boolean functions quantum fingerprinting is exponentially worse than classical deterministic SMP protocols."
  ],
  misconceptions: [
    "“It is a faster algorithm.” It saves communication in one model; nothing is computed faster.",
    "“The parties need entanglement.” The 2001 protocol uses none; shared EPR pairs appear only in the paper’s separate section on exact fingerprinting.",
    "“The fingerprint stores the string.” Holevo’s theorem limits what b qubits can yield to b bits. Comparison needs only an inner product.",
    "“The 2016 experiment showed quantum communication is better in practice.” It beat an optimised classical lower bound for gigabit inputs, with quantum information counted through a model of the light; classical protocols with a shared key were outside the comparison by design."
  ],
  howItCompares: [
    "Against classical private-coin protocols the quantum message is exponentially shorter, O(log n) qubits per copy against Θ(√n) bits, but constants decide finite cases. Arrazola and Touchette’s bound is about 1.66√n bits in total at error 0.01, while the best known protocol used as the Xu experiment’s benchmark costs 16√n bits; the Xu paper puts the gap between that protocol and the lower bound it quotes at about two orders of magnitude.",
    "Superdense coding doubles a qubit’s classical capacity only with pre-shared entanglement, and random access codes pack a few bits per qubit for reading one of them. Fingerprinting compresses exponentially, but only for comparison, and needs no shared state. The swap test page analyses the comparison circuit for arbitrary states; here the overlaps of every pair are fixed in advance by a code."
  ],
  whyItMatters: [
    "Quantum fingerprinting is one of the few exponential quantum advantages proved without any assumption about computational hardness, and one of fewer still tested at the input sizes the theorem needs. It shows what such advantages are made of: a restricted model, a classical lower bound in that model, and a quantum protocol under it. It also shows how they can vanish when the model changes, here by sharing a key."
  ],
  faq: [
    { q: "How many qubits does a quantum fingerprint need?", a: "With the code-based construction, ⌈log₂ m⌉ + 1 per copy for code length m = cn, so log₂ n plus a constant. The paper’s random construction needs log₂(4n/(δ² log₂ e)) qubits for overlap at most δ, and any construction needs Ω(log(n/δ)). In this page’s example, 16-bit strings use 8 qubits per copy." },
    { q: "Why is the classical cost √n and not log n?", a: "Without shared randomness the parties cannot agree on which codeword positions to report, and independent samples meet often enough only when each side sends about √m of them. Newman and Szegedy proved every private-coin SMP protocol for equality needs Ω(√n) bits." },
    { q: "Does it help if Alice and Bob share a random key?", a: "No. With a shared key the classical parties report the same random codeword position and reach error ε with O(log(1/ε)) bits, shorter than any fingerprint of a long string." },
    { q: "Has quantum fingerprinting been demonstrated?", a: "Optically, yes. Xu et al. (2015) beat the best known classical protocol for inputs up to 1.42 × 10⁸ bits; Guan et al. (2016) reported beating an optimised classical lower bound by up to 84% for 1–2 gigabit inputs over 20 km; Zhong et al. (2021) used six wavelength channels over about 40 km. All used weak coherent pulses, not qubit registers." },
    { q: "Is the error one-sided?", a: "Yes. Equal strings give identical fingerprints and always pass. All error comes from unequal strings passing every test, at most ((1 + δ²)/2)ᵏ after k tests." },
    { q: "Where does the name “swap test” come from?", a: "Not from the fingerprinting paper, which describes the circuit without naming it. Gottesman and Chuang’s quantum digital signature paper, posted in May 2001, cites it for the circuit and says it will call it the swap test." }
  ],
  related: ["swap-test", "quantum-digital-signatures", "superdense-coding", "quantum-random-access-coding", "bb84-protocol", "quantum-matrix-product-verification"],
  relatedLearnSlug: "vectors-and-inner-products",
  lessonLinks: [
    { slug: "vectors-and-inner-products", title: "Vectors and Inner Products" },
    { slug: "swap-and-iswap", title: "SWAP and iSWAP Gates" },
    { slug: "toffoli-and-fredkin-gates", title: "Toffoli and Fredkin Gates" },
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "photonic-qubits", title: "Photonic Qubits" }
  ],
  termLinks: [
    { slug: "inner-product", title: "Inner Product" },
    { slug: "fredkin-gate", title: "Fredkin Gate (Controlled-SWAP)" },
    { slug: "coherent-state", title: "Coherent State" },
    { slug: "hong-ou-mandel-effect", title: "Hong-Ou-Mandel Effect" },
    { slug: "single-photon-detector", title: "Single-Photon Detector" }
  ],
};
