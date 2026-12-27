import type { Algorithm } from "../algorithmTypes";

export const wiesnerQuantumMoneyAlgorithm: Algorithm = {
  slug: "wiesner-quantum-money",
  name: "Wiesner’s Quantum Money (Conjugate-Coding Banknotes)",
  year: "1983",
  inventor: "Stephen Wiesner",
  category: "cryptography",
  speedupType: "none-proven",
  difficulty: 3,
  summary:
    "Wiesner’s quantum money is a banknote made of qubits, each prepared in one of the four states |0⟩, |1⟩, |+⟩, |−⟩ according to a secret record kept by the bank, so that only the bank can check it and nobody can copy it reliably. A forger who tries to turn one n-qubit note into two passes the bank’s check with probability at most (3/4)ⁿ, but the scheme breaks completely if the bank hands verified notes back unchanged.",
  problem:
    "A bank wants to issue tokens that anyone can carry and hand on, that the bank can always recognise as its own, and that nobody, the holder included, can duplicate. Any classical information can be copied, so classical security rests on hard-to-reproduce materials or on a ledger. The precise question Wiesner raised is: can a bank prepare states, with a secret key, such that a counterfeiter holding one genuine note cannot produce two notes that both pass the bank’s verification, except with a probability that falls exponentially in the size of the note?",
  howItWorks:
    "For each note the bank picks a serial number and two secret random strings of n bits: a basis string b and a value string s. Qubit i is prepared in |sᵢ⟩ if bᵢ = 0 (the Z basis) or in H|sᵢ⟩, that is |+⟩ or |−⟩, if bᵢ = 1 (the X basis). The bank files (b, s) under the serial number. To verify, the bank looks up the record and measures each qubit in its recorded basis; a genuine note gives the recorded value every time, so it passes with certainty and is left unchanged. A counterfeiter does not know b. Any attempt to read a qubit in the wrong basis randomises it, and the no-cloning theorem rules out copying the four states exactly. Molina, Vidick and Watrous proved in 2012 that the best possible attempt to make two passing notes from one succeeds with probability exactly (3/4)ⁿ.",
  realWorldImpact:
    "No quantum banknote circulates today, and none can until quantum memories keep qubits coherent for the life of a note. The scheme’s influence is conceptual: Wiesner’s “Conjugate Coding” paper introduced the idea of storing information in two incompatible bases, the same four states that the BB84 key distribution protocol later used, and it started the study of uncloneable cryptography, including public-key quantum money, quantum lightning and copy protection. Photonic experiments since 2017 have prepared, verified and even forged quantum-money states on the fly, but none stored a note.",
  relatedLearnSlug: "no-cloning-theorem",
  lastUpdated: "December 27, 2026",
  overview: [
    "Wiesner’s quantum money is the first proposal to use quantum states as a cryptographic object rather than as a way to compute. A note is a serial number plus n qubits. Each qubit is one of four states that come in two pairs: |0⟩ and |1⟩ are orthogonal, |+⟩ and |−⟩ are orthogonal, and every state of one pair overlaps every state of the other with probability 1/2. Such bases are called conjugate, or mutually unbiased: measuring in one reveals nothing about a value stored in the other.",
    "The scheme is private-key: only the bank holds the record of bases and values, so only the bank can check a note. That makes it closer to a cheque than to cash, since every verification is a visit to the bank. Making notes that anyone can check without the secret is the public-key quantum money problem, which is still open in an important sense: Liu, Montgomery and Zhandry wrote in 2022 that no publicly verifiable scheme was known to be provably secure from standard assumptions.",
    "This page works one four-qubit note through two threats: an offline forger, limited to 3/4 per qubit, and the bomb-tester attack of Nagaj, Sattath, Brodutch and Unruh, which needs only a bank that returns verified notes.",
  ],
  history: [
    "Stephen Wiesner wrote “Conjugate Coding” at Columbia University’s physics department, as the paper’s byline shows. Nagaj, Sattath, Brodutch and Unruh date the idea to circa 1970 and note that it took some time to be published; it appeared in ACM SIGACT News, volume 15, issue 1, pages 78–88, in 1983, the citation Molina, Vidick and Watrous give. The paper has two examples: a channel that carries two messages of which the receiver can read only one, and “money that it is physically impossible to counterfeit”, built from twenty two-state systems such as spin-½ nuclei.",
    "Wiesner’s own security argument was short: a forger who measures each system picks the wrong basis half the time and is then caught half the time, so each system passes with probability 3/4 and a twenty-system note with probability (3/4)²⁰, which the paper gives as less than 0.00317. Molina, Vidick and Watrous later remarked that Wiesner reached a similar bound through a not-so-rigorous argument. Their 2012 paper proved the exact optimum for any simple counterfeiting attack, (3/4)ⁿ, with semidefinite programming.",
    "The weak point surfaced with interactive attacks. As Nagaj and coauthors summarise, Aaronson (2009) and Lutomirski (2010) independently showed the scheme is insecure if the bank returns valid notes and also the post-measurement state of invalid ones. Nagaj, Sattath, Brodutch and Unruh (preprint 2014, published in Quantum Information and Computation in 2016) went further: even a bank that destroys every failed note and returns only valid ones can be beaten, by an attack modelled on the Elitzur–Vaidman bomb tester.",
  ],
  intuition: [
    "Think of each qubit as a coin that the bank has laid either flat, heads or tails (the Z basis), or on its edge facing left or right (the X basis), and the bank remembers which. A forger who looks at a coin must decide how to look. Looking at an edge coin from above does not just give a random answer; it also lays the coin flat, so the bank will later find it wrong half the time.",
    "The online attack works differently. Instead of measuring the note, the attacker nudges it by a tiny angle and lets the bank measure. If the qubit is in the Z basis, the bank’s measurement almost always snaps it back and erases the nudge; if it is |+⟩, the nudge does nothing to the note but accumulates on the attacker’s private probe qubit. After many visits the probe has turned all the way round only for |+⟩.",
  ],
  steps: [
    "Mint: choose a fresh serial number and random strings b, s ∈ {0,1}ⁿ; prepare qubit i as Hᵇⁱ|sᵢ⟩, giving |0⟩, |1⟩, |+⟩ or |−⟩; store (serial, b, s) in the bank’s secret database.",
    "Verify: the holder brings the note to the bank; the bank looks up (b, s), measures qubit i in the Z basis if bᵢ = 0 or the X basis if bᵢ = 1, and accepts only if every outcome equals sᵢ.",
    "After a pass: in Wiesner’s plain scheme the measured qubits are undisturbed and the note could be returned; the safe practice recommended by Nagaj and coauthors is to retire it and issue a fresh note with a new serial number and new (b, s).",
    "After a fail: the bank keeps or destroys the note and treats the event as an attempted forgery; it must never return the post-measurement state.",
    "Choose n: for a target forgery probability ε under the offline bound, take n ≥ ln ε / ln(3/4); 49 qubits give a probability below 10⁻⁶ (computed here). Noise in real devices forces an acceptance threshold below 100% correct, which raises n.",
  ],
  workedExample: [
    "Take an illustrative four-qubit note with basis string b = 0110 and value string s = 0101, so the qubits are |0⟩, |−⟩, |+⟩, |1⟩ (qubit 2 is H|1⟩ = |−⟩, qubit 3 is H|0⟩ = |+⟩). The bank measures qubits 1 and 4 in Z and qubits 2 and 3 in X; a genuine note gives 0, 1, 0, 1 with certainty.",
    "Offline forger with one note who wants two that pass. Measuring each qubit in Z or X at random and preparing two copies of the result: a right guess (probability 1/2) gives two perfect copies; a wrong guess gives copies that each pass with probability 1/2, so both pass with probability 1/4. Per qubit that is 1/2 + 1/8 = 0.625, and for four qubits 0.625⁴ = 0.1526; a seeded simulation of 100,000 random four-qubit notes gave 0.15269. The optimal cloner raises the per-qubit value to 0.75 and the four-qubit value to 0.3164, about one success in three; the deep sections check that value with NumPy.",
    "Online attacker against a bank that returns valid notes. With N = 10 bank visits per test stage the bomb-tester attack identifies a random qubit without being caught with probability 0.8046 (1 for |+⟩ and |−⟩, 0.6093 for |0⟩ and |1⟩), so a random four-qubit note is fully learned with probability 0.4192 using at most 80 visits. With N = 100 the four-qubit success rises to 0.9071 (at most 800 visits), and with N = 1000 to 0.9902. Once the attacker knows every qubit, they keep the original and can prepare any number of perfect copies.",
  ],
  complexity: [
    { label: "Qubits per note", value: "n, each in one of four states; no entanglement needed to mint or verify. Wiesner’s example used n = 20 two-state systems." },
    { label: "Bank storage", value: "2n secret bits per note (basis and value strings) plus the serial number, kept for every note in circulation, unless a pseudorandom function generates them." },
    { label: "Verification", value: "n single-qubit measurements in Z or X by the bank; a genuine noiseless note passes with probability 1." },
    { label: "Best offline counterfeit (two notes from one)", value: "Exactly (3/4)ⁿ (Molina, Vidick and Watrous 2012); 0.3164 for n = 4 and below 10⁻⁶ from n = 49 (computed here)." },
    { label: "Simple measure-and-prepare counterfeit", value: "(5/8)ⁿ for two passing notes from one; 0.1526 for n = 4 (computed and simulated here)." },
    { label: "Online bomb-tester attack, bank returns valid notes", value: "Success ≥ (1 − π²/(4N))²ⁿ with up to 2N visits per qubit (Nagaj et al.); exact value for a random note [1/2 + cos⁴ᴺ(π/2N)/2]ⁿ, 0.9071 for n = 4, N = 100 (computed here)." },
    { label: "Classical-verification variant", value: "Optimal simple attack (3/4 + √2/8)ⁿ ≈ 0.9268ⁿ (Molina et al.); 182 qubits needed for 10⁻⁶ (computed here)." },
  ],
  hardwareNeeds: [
    "A source of single qubits in the four states and a way to measure them in two bases. Photon polarisation does this easily, which is why every experiment so far is optical; Wiesner suggested isolated nuclear spins.",
    "A quantum memory that holds each qubit with high fidelity for as long as the note circulates. Wiesner remarked that devices of his day kept phase coherence for about a second. The 2018 experiments by Bozzio et al. and Guan et al. generated and read out the states on the fly with no memory at all, so storage remains the main gap.",
    "Noise tolerance. Real verification accepts a note when the fraction of correct outcomes exceeds a threshold. For the classical-verification credit-card variant with single photons the threshold is 7/8; Bozzio and coauthors measured fractions between 0.953 and 0.966 with weak laser pulses, above it.",
  ],
  applications: [
    "Unforgeable tokens checked by their issuer, such as tickets, single-use credentials and the “quantum credit card” Bozzio et al. built.",
    "A model problem for uncloneable cryptography: copy protection of programs and one-shot primitives build on the question Wiesner posed, and Zhandry’s quantum lightning gives applications such as randomness with a proof of entropy.",
    "A teaching example for conjugate bases and no-cloning that leads directly to BB84 key distribution, which uses the same four states.",
  ],
  limitations: [
    "Private verification only: every check needs the bank and its secret database, so the money cannot be checked offline like cash.",
    "The bank must handle notes carefully after verification. Returning failed notes allows the Aaronson–Lutomirski attack; returning valid notes allows the bomb-tester attack. Nagaj and coauthors conclude the scheme can only be safe if the bank replaces valid notes after validation.",
    "The (3/4)ⁿ bound covers simple counterfeiting by one holder with one note. It does not cover attacks that use the bank as an oracle, or physical side channels such as multi-photon laser pulses.",
    "The bank’s database grows with every note issued. A 1983 variant by Bennett and coauthors, described by Nagaj et al., generates the strings with a pseudorandom function, making security computational.",
  ],
  misconceptions: [
    "“No-cloning means a forger always fails.” No: an optimal forger passes a single-qubit note 75% of the time. Security comes from many qubits, each costing the forger a factor of 3/4.",
    "“The bank’s measurement destroys the note.” Measuring a genuine note in its own basis leaves it unchanged. That is exactly why returning a measured note leaks information to an adaptive attacker.",
    "“Wiesner’s scheme is broken.” Its offline security is proved. It is broken only in the online model where valid notes are returned without being replaced, which the bank can avoid.",
    "“Quantum money is a quantum cryptocurrency.” Wiesner money has a central bank with a secret database. Zhandry proposed quantum lightning as one route to a currency without a blockchain, but that is a different, public-key, computationally secure object.",
  ],
  howItCompares: [
    "Against BB84: both use the same four states and the same fact that the wrong basis randomises the outcome. In BB84 the receiver does not know the bases either, and the two parties compare bases afterwards to build a shared key; in Wiesner money the verifier knows the bases all along and nothing is announced.",
    "Against public-key quantum money: knot-based or Aaronson–Christiano notes can be checked by anyone with a quantum computer, at the cost of computational assumptions, and several concrete instantiations have been broken. Wiesner’s scheme needs no assumption for its offline security.",
  ],
  whyItMatters: [
    "Its history shows that a complete proof against one attacker (offline, one note) can still miss a practical attack that uses the honest party as an oracle.",
  ],
  faq: [
    { q: "Who invented quantum money and when?", a: "Stephen Wiesner, at Columbia University, around 1970; his paper “Conjugate Coding” was published in ACM SIGACT News volume 15, issue 1, in 1983." },
    { q: "What is the probability of counterfeiting a Wiesner note?", a: "For a forger who has one n-qubit note and wants two that both pass, the best possible success is exactly (3/4)ⁿ, proved by Molina, Vidick and Watrous in 2012. That is 0.3164 for 4 qubits, 0.00317 for 20 and below 10⁻⁶ from 49 qubits." },
    { q: "Why is it (3/4)ⁿ and not (1/2)ⁿ?", a: "Because a forger can do better than guessing. A cloner tuned to the four states makes two approximate copies that the bank accepts together with probability 3/4 per qubit. The semidefinite-programming proof shows nothing beats that, even with entanglement across qubits." },
    { q: "How can Wiesner’s quantum money be broken?", a: "Only through the bank. If the bank returns notes that failed, an attacker learns from the disturbed states (Aaronson 2009, Lutomirski 2010). If it returns valid notes unchanged, the bomb-tester attack of Nagaj, Sattath, Brodutch and Unruh learns every qubit with a failure probability f that the attacker chooses, using about π²n²/f visits one qubit at a time or π²n/f visits with all qubits in parallel." },
    { q: "How does a bank defend against the bomb-tester attack?", a: "By never returning a verified note unchanged: it retires the note and issues a fresh one with a new serial number and new secret strings. Nagaj and coauthors state that the attack does not work under this rule." },
    { q: "Has quantum money been built?", a: "Partly. Bozzio et al. (2018) and Guan et al. (2018) prepared and verified quantum-money states with weak laser pulses in real time, and Bartkiewicz et al. (2017) forged optical notes in the lab to test acceptance thresholds. None stored a note in a quantum memory, which is the missing piece for real banknotes." },
    { q: "Can anyone verify a quantum banknote without the bank?", a: "Not in Wiesner’s scheme. Public-key proposals from knots (Farhi et al., 2010), hidden subspaces (Aaronson and Christiano, 2012) and quantum lightning (Zhandry, 2017) aim at that, but several concrete versions have been broken." },
  ],
  related: ["bb84-protocol", "quantum-digital-signatures", "quantum-coin-flipping", "blind-quantum-computation", "superdense-coding"],
  lessonLinks: [
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "measurement-in-other-bases", title: "Measurement in Other Bases" },
    { slug: "change-of-basis", title: "Change of Basis" },
  ],
  termLinks: [
    { slug: "quantum-money", title: "Quantum Money" },
    { slug: "no-cloning-theorem", title: "No-Cloning Theorem" },
    { slug: "bb84-protocol", title: "BB84 Protocol" },
    { slug: "quantum-memory", title: "Quantum Memory" },
    { slug: "povm", title: "POVM" },
  ],
};
