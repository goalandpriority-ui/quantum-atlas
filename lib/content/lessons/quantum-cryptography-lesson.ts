import type { Lesson } from "../lessonTypes";
import { p, h3, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const cryptoLesson: Lesson = {
  slug: "quantum-cryptography-lesson",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Quantum Cryptography",
  seoTitle: "Quantum Cryptography Explained: QKD Families, Where the Security Comes From, Real Attacks, Distance Limits and How QKD Relates to Post-Quantum Cryptography",
  description:
    "An overview of quantum cryptography with worked numbers: why a one-time pad needs fresh key, why non-orthogonal states protect it, the main QKD families (BB84, six-state, B92, entanglement-based, continuous-variable, MDI, twin-field and device-independent), the attacks that have hit real systems, the repeaterless rate limit, and how QKD compares with NIST’s post-quantum standards.",
  intro: [
    "Quantum key distribution, QKD, lets two parties grow a shared secret key while any eavesdropper is forced to leave traces in the data. That single idea has produced a whole family of protocols, a long line of security proofs, a list of real attacks on commercial equipment, and a policy debate about whether QKD or post-quantum software is the better answer to quantum computers.",
    "This lesson is the map of that field. It does not rerun the full BB84 simulation with sifting, noise, error correction and decoy states: the project lesson A BB84 Simulation with Noise does that end to end. Here the examples are different ones: a one-time pad checked as a probability table, an eavesdropper who measures halfway between the two BB84 bases, the six-state and two-state protocols, a Bell-test key computed in Qiskit, the device-independent key rate, the repeaterless bound at real fibre distances, and the photon statistics behind the most famous practical attack.",
    "You should know measurement in different bases, the no-cloning theorem and the CHSH test. Every number below was computed in NumPy for this page or comes from a source listed at the end, named in the text where it is used.",
  ],
  youWillLearn: [
    "Why the one-time pad is perfectly secret, checked as a probability table, and what key reuse leaks.",
    "Why non-orthogonal states protect the key, with the best single-qubit attack worked out exactly.",
    "Why a security proof must cover every attack, comparing a 17% toy threshold with the 11% general one.",
    "How the main QKD families differ: prepare-and-measure, entanglement-based, continuous-variable, MDI, twin-field and device-independent.",
    "How a Bell test can certify a key, and how much key rate device independence costs.",
    "Why loss caps every repeaterless link at about 1.44η bits per pulse, and what twin-field QKD changes.",
    "Which practical attacks have worked on real systems, and how QKD and post-quantum cryptography compare.",
  ],
  prerequisites: [
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "measurement-in-other-bases", title: "Measurement in Other Bases" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  next: [
    { slug: "project-bb84-simulation-with-noise", title: "Project: A BB84 Simulation with Noise" },
    { slug: "post-quantum-cryptography-nist-standards", title: "Post-Quantum Cryptography: What Shor Breaks, What Survives, and the NIST Standards (ML-KEM, ML-DSA, SLH-DSA)" },
    { slug: "will-quantum-computers-break-bitcoin", title: "Will Quantum Computers Break Bitcoin?" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site (NumPy 2.5.3; the Qiskit listing used Qiskit 2.6.3; circuit widgets are QuantumAtlas simulations). Each reference below was opened on 22 December 2026, and its note says what was checked there. Distances, attack results and key-rate crossovers quoted from papers are the authors’ reported or simulated values at the date of the source, and policy positions are those stated by NIST and the NSA on the pages listed.",
  sections: [
    {
      id: "problem",
      heading: "The problem: a key that is used once and shared by two",
      blocks: [
        p("A one-time pad encrypts a message by adding a random key to it bit by bit, modulo 2 (XOR). Its security can be checked directly as a probability table. Take 2-bit messages with a lopsided prior that an attacker might know: 00 with probability 0.5, 01 with 0.25, 10 and 11 with 0.125 each. Draw the key uniformly from the four 2-bit strings. I built the joint table of message and ciphertext in NumPy."),
        example(
          "The pad leaves the attacker exactly where she started",
          "Every ciphertext c = m XOR k has probability 0.25, whatever the message distribution, because for each fixed m the four keys send it to the four ciphertexts once each.",
          "The conditional probability P(m | c) came out as 0.5, 0.25, 0.125, 0.125 in every one of the four columns, identical to the prior.",
          "So seeing the ciphertext changes nothing the attacker believes about the message. This is what perfect secrecy means, and no computing power changes a table of probabilities.",
          "The proof needs only two things: the key is uniform, and it is as long as the message. Remove either and the columns stop matching the prior."
        ),
        p("The third condition is that the key is used once. Reuse breaks the scheme instantly. Encrypt the letter Y (ASCII 01011001) and later the letter N (01001110) with the same key 10011100. The ciphertexts are 11000101 and 11010010. Anyone who XORs them gets 00010111, which is Y XOR N: the key has cancelled. The attacker now knows the two messages differ in exactly four bit positions and agree in the other four, without ever learning the key."),
        p("So the hard part of perfect secrecy is logistics: a fresh random key as long as all the traffic, sitting with both parties and nobody else. Public-key methods dodge that by relying on problems such as factoring, which Shor’s algorithm would solve on a large fault-tolerant quantum computer. QKD instead tries to deliver the fresh key itself, with physics doing the job of detecting a copier."),
        callout("A note on origins", "The arXiv record of Bennett and Brassard’s BB84 paper says it first appeared in the proceedings of an international conference on computers, systems and signal processing held in Bangalore, India, in 1984, and was later retypeset for Theoretical Computer Science in 2014. The paper’s abstract also proposes a quantum coin-tossing protocol and notes that it can be subverted using the Einstein–Podolsky–Rosen effect, an early sign that quantum mechanics helps some cryptographic tasks and not others."),
      ],
    },
    {
      id: "security-idea",
      heading: "Where the security comes from: states that cannot be told apart",
      blocks: [
        p("BB84 encodes bit 0 as |0⟩ or |+⟩ and bit 1 as |1⟩ or |−⟩, choosing the basis at random. The full protocol and its simulation are in the BB84 project lesson. Here the question is narrower: what is the best an eavesdropper can do with one qubit in hand?"),
        p("Any two of the four states from different bases have squared overlap |⟨0|+⟩|² = 1/2. Two states with non-zero overlap cannot be distinguished with certainty, and the no-cloning theorem stops Eve from making copies to measure later. The no-cloning lesson gives the best single-shot guess between two equally likely pure states with overlap s as ½(1 + √(1 − s²)). For s² = 1/2 that is 0.8536, which equals cos²(π/8). As a check, I scanned 200,001 real measurement bases for telling |0⟩ from |+⟩ in NumPy, and the best success was 0.8536 as well."),
        h3("The halfway attack"),
        p("Eve can reach that number on every BB84 state at once by measuring in a basis rotated halfway between Z and X: |β₀⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩ and |β₁⟩ = −sin(π/8)|0⟩ + cos(π/8)|1⟩. Both encodings of bit 0, |0⟩ and |+⟩, sit at the same angle π/8 from |β₀⟩. I computed her result for all four states and then let her resend the state she found."),
        example(
          "Halfway basis versus the obvious attack",
          "Halfway basis: Eve guesses Alice’s bit correctly with probability 0.8536 on every state. After she resends |β₀⟩ or |β₁⟩, Bob’s error rate in the sifted key is exactly 0.2500.",
          "Obvious attack, measuring in Z or X at random: she guesses the bit correctly with probability 0.75 overall, and the sifted error rate is also 0.2500.",
          "Same disturbance, better guessing. But count information instead of guesses. After the public basis announcement, the Z/X attacker knows which half of her guesses were made in the right basis, so she holds exactly 0.5 bit per sifted bit. The halfway attacker cannot use the announcement: given Alice’s basis, her error is still 0.146, so her information is 1 − h(0.146) = 0.399 bit.",
          "Neither attack is free. Each one that gives Eve something forces a 25% error rate, which is far above anything Alice and Bob would accept."
        ),
        circuit({
          title: "Eve’s halfway measurement on Alice’s |0⟩ (q0) and |+⟩ (q1)",
          n: 2,
          cols: [[g.H(1)], [g.RY(0, -Math.PI / 4), g.RY(1, -Math.PI / 4)]],
          shots: 1024,
          predict: "Both qubits carry bit 0, once in Z (q0 = |0⟩) and once in X (q1 = |+⟩). RY(−π/4) followed by a Z measurement is a measurement in the halfway basis. Each qubit should read 0 with probability cos²(π/8) ≈ 0.854, independently. Results show q0 as the rightmost bit.",
          explain: "The exact probabilities from a NumPy state-vector calculation in Qiskit bit order are P(00) = 0.7286, P(01) = 0.1250, P(10) = 0.1250 and P(11) = 0.0214, the products of 0.854 and 0.146. A 0 on either qubit is Eve’s correct guess of Alice’s bit, and she gets it with the same probability whichever basis Alice used. The widget shows only the measurement; it does not model Eve resending a state. QuantumAtlas simulation.",
        }),
        h3("Why the proof must cover every attack"),
        p("Scarani and colleagues, in their review of practical QKD security, use a simple attack to show how a secret fraction is computed. Eve intercepts a fraction p of the qubits and resends them; the error rate is Q = p/4 and her information is I_E = 2Q. With uniform bits Alice and Bob share I(A:B) = 1 − h(Q), so the secret fraction under this assumption is r = 1 − h(Q) − 2Q. I solved for where it reaches zero: Q = 17.05%, matching the review’s figure of about 17%."),
        p("That number is only valid if Eve is limited to this attack. Shor and Preskill’s proof covers every attack quantum mechanics allows, and gives the rate 1 − 2h(Q). In the full text they write that the protocol works as long as the measured bit and phase error rates are below 11%, the point where this rate hits zero; I find the zero at Q = 11.00%."),
        table(
          ["Error rate Q", "Toy attack only: 1 − h(Q) − 2Q", "All attacks: 1 − 2h(Q)"],
          [
            ["2%", "0.819", "0.717"],
            ["5%", "0.614", "0.427"],
            ["8%", "0.438", "0.196"],
            ["10%", "0.331", "0.062"],
            ["Zero at", "17.05%", "11.00%"],
          ],
          "Secret fraction per sifted bit, computed in NumPy. The gap between the columns is the price of not knowing what Eve did."
        ),
        diagram("qkd-rate", "The general BB84 secret fraction 1 − 2h(Q) against the error rate Q, marked at 2%, 5% and 11%, where it falls to about zero."),
      ],
    },
    {
      id: "families",
      heading: "The QKD families at a glance",
      blocks: [
        p("Scarani and colleagues sort QKD protocols by how the receiver detects the signal: discrete-variable protocols count photons, continuous-variable protocols use homodyne detection, and distributed-phase-reference protocols count photons but code the key in the relation between successive pulses. They stress that the crucial difference is the detection scheme. Cutting across that, a protocol can be prepare-and-measure (Alice sends states) or entanglement-based (a source sends half of a pair to each side), and the review notes that every prepare-and-measure scheme has an entanglement-based translation, so a security proof for one carries over to the other."),
        table(
          ["Family", "Examples", "What is sent and measured", "Notes from the sources"],
          [
            ["Prepare-and-measure, discrete", "BB84, six-state, B92, SARG04", "Single photons or weak pulses in a few polarisation or phase states; photon counting", "SARG04 uses the BB84 states but codes the bit in the basis, and was designed for attenuated lasers (Scarani et al.)"],
            ["Entanglement-based", "E91, BBM", "Pairs from a source; both sides measure", "BBM is the entanglement version of BB84, and E91 is equivalent to it when run with qubits (Scarani et al.)"],
            ["Continuous-variable", "GG02", "Gaussian-modulated coherent states; homodyne detection of one quadrature", "Alice forgets the quadrature Bob did not measure (Scarani et al.)"],
            ["Distributed-phase-reference", "COW, DPS", "Trains of weak pulses; bit in pulse/no-pulse pattern (COW) or phase difference (DPS)", "COW is described as tailored for laser sources (Scarani et al.)"],
            ["Measurement-device-independent", "MDI-QKD", "Alice and Bob both send to an untrusted relay that makes a Bell-state measurement", "Removes all detector side channels, per Lo, Curty and Qi"],
            ["Twin-field", "TF-QKD", "Phase-randomised fields from two sites interfere at a central station", "Key rate scales as √η, per Lucamarini and colleagues"],
            ["Device-independent", "DI-QKD", "Entangled pairs; security from the size of a Bell violation", "Rate bound as a function of the CHSH value, per Acín and colleagues"],
          ],
          "A map of QKD families. The descriptions summarise the sources named in each row."
        ),
        p("The families trade different things. MDI, twin-field and device-independent protocols each remove some trust in the hardware or some of the distance penalty, and the sections below show what each pays for it in key rate or in assumptions. The rest of this lesson takes them in turn, starting with two variations on BB84 itself."),
      ],
    },
    {
      id: "variants",
      heading: "Two variations: six states and two states",
      blocks: [
        h3("The six-state protocol"),
        p("Add a third basis, Y, with states (|0⟩ ± i|1⟩)/√2, so that Alice and Bob each choose among three bases. Scarani and colleagues describe it as adding a third mutually unbiased basis and note that Lo proved its unconditional security in 2001. I computed two of its basic numbers by direct enumeration over all states, bases and outcomes."),
        example(
          "Six-state sifting and intercept-resend",
          "Sifting: Alice and Bob pick the same basis with probability 3 × (1/3)² = 1/3, down from 1/2 in BB84. Of 30,000 qubits sent, about 10,000 survive.",
          "Intercept-resend: Eve picks the wrong basis with probability 2/3, and then Bob’s result is a fair coin. The error rate she causes is (2/3) × (1/2) = 1/3. My enumeration over all 6 × 3 × 2 cases returned 0.3333; the same code for BB84 returned 0.2500.",
          "So the extra basis makes a crude eavesdropper more visible, at the cost of throwing away more of the raw key.",
          "The review adds a practical catch: under loss the six-state protocol performs worse, because it needs extra lossy optics to measure the third basis."
        ),
        h3("B92: two non-orthogonal states"),
        p("B92 uses just two states. In the version I computed, |0⟩ means bit 0 and |+⟩ means bit 1. Bob measures in Z or X at random. A Z result of 1 is impossible for |0⟩, so it proves Alice sent |+⟩; an X result of − is impossible for |+⟩, so it proves she sent |0⟩. Every other result is inconclusive and discarded."),
        math([
          "P(conclusive | Alice sent |0⟩) = ½ × |⟨−|0⟩|² = ½ × ½ = 0.25",
          "P(conclusive | Alice sent |+⟩) = ½ × |⟨1|+⟩|² = ½ × ½ = 0.25",
          "P(wrong conclusion) = ½ × |⟨1|0⟩|² = 0  and  ½ × |⟨−|+⟩|² = 0",
        ], "B92 bookkeeping for the states |0⟩ and |+⟩, checked in NumPy. One pulse in four gives a key bit, and with a noiseless channel none of those bits is wrong."),
        p("The elegance hides a weakness. Scarani and colleagues state that B92 is secure only if some other signal is present, and that unconditional security has been proved for single-photon implementations and for some with a strong reference pulse. One way to see why follows from the bookkeeping above: an eavesdropper who makes Bob’s own measurement can identify one pulse in four for certain and resend it correctly. If she blocks the other three, Bob sees no errors at all, only extra loss, unless something else, such as a bright reference pulse, shows that pulses are being removed."),
      ],
    },
    {
      id: "entanglement",
      heading: "Keys from entanglement, and certifying them with a Bell test",
      blocks: [
        p("In the entanglement-based picture, a source sends one qubit of |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 to Alice and the other to Bob. If both measure in the same basis, their results are equal and random: a shared key bit that neither chose. Scarani and colleagues describe Ekert’s 1991 protocol, E91, as entanglement-based, with its security resting on the violation of a Bell inequality: a test that an eavesdropper holding information about the results would spoil."),
        p("Measuring along an angle θ in the x–z plane is the same as applying RY(−θ) and then measuring Z. For |Φ⁺⟩ the two results agree with probability cos²((θ_A − θ_B)/2). The widget puts Alice at 0 and Bob at π/4, one of the CHSH setting pairs."),
        circuit({
          title: "A shared pair measured at Z (q0, Alice) and at 45° (q1, Bob)",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.RY(1, -Math.PI / 4)]],
          shots: 1024,
          predict: "H and CX make |Φ⁺⟩. Bob’s RY(−π/4) turns his Z measurement into a measurement at 45°. Expect agreement (00 or 11) with probability cos²(π/8) ≈ 0.854, split evenly, and disagreement (01 or 10) with about 0.146.",
          explain: "The exact probabilities in Qiskit bit order are P(00) = P(11) = 0.4268 and P(01) = P(10) = 0.0732, so the correlation is 0.854 − 0.146 = 0.7071 = cos(π/4). Rounds like this are not key rounds; they feed the CHSH test. When Bob instead uses angle 0, the outcomes agree every time and become key bits. QuantumAtlas simulation.",
        }),
        p("The listing below computes all four CHSH correlations exactly with Qiskit’s Statevector class, for Alice’s settings 0 and π/2 and Bob’s π/4 and −π/4, plus a key round where both use angle 0."),
        math([
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit.quantum_info import Statevector, SparsePauliOp",
          "",
          "def corr(theta_a, theta_b):",
          "    qc = QuantumCircuit(2)",
          "    qc.h(0); qc.cx(0, 1)          # |Φ+⟩ shared by Alice (q0) and Bob (q1)",
          "    qc.ry(-theta_a, 0)            # Alice measures at angle theta_a",
          "    qc.ry(-theta_b, 1)            # Bob measures at angle theta_b",
          "    return Statevector(qc).expectation_value(SparsePauliOp('ZZ')).real",
          "",
          "a, a2, b, b2 = 0, np.pi/2, np.pi/4, -np.pi/4",
          "E_ab, E_ab2 = corr(a, b), corr(a, b2)",
          "E_a2b, E_a2b2 = corr(a2, b), corr(a2, b2)",
          "S = E_ab + E_ab2 + E_a2b - E_a2b2",
          "print('E:', [round(float(x), 4) for x in (E_ab, E_ab2, E_a2b, E_a2b2)])",
          "print('S =', round(float(S), 4), '  same setting E(0,0) =', round(float(corr(0, 0)), 4))",
          "",
          "# output:",
          "# E: [0.7071, 0.7071, 0.7071, -0.7071]",
          "# S = 2.8284   same setting E(0,0) = 1.0",
        ], "Run on 22 December 2026 with Qiskit 2.6.3 and NumPy 2.5.3 (exact statevector, no sampling)."),
        p("S = 2√2 = 2.8284 is the largest value quantum mechanics allows, as the CHSH lesson derives, and E(0,0) = 1 is a perfectly correlated key round. A protocol has to spend rounds on the test. If, as an illustration, Alice picks from three angles {0, π/4, π/2} and Bob from {π/4, π/2, 3π/4}, only 2 of the 9 equally likely setting pairs match, so 2/9 = 22% of rounds give key and the rest are available for the Bell test."),
        h3("Device-independent QKD: what the Bell test buys"),
        p("Acín, Brunner, Gisin, Massar, Pironio and Scarani studied the device-independent scenario, in which nothing is assumed about how Alice’s and Bob’s devices work. Against collective attacks they bound Eve’s information by a function of the CHSH value alone, giving the key rate in their equations (2) and (3):"),
        math([
          "r ≥ 1 − h(Q) − h( (1 + √((S/2)² − 1)) / 2 )",
          "for depolarised correlations:  S = 2√2 (1 − 2Q)",
        ], "Device-independent key rate of Acín and colleagues, with h the binary entropy. They report a critical error rate of about 7.1% in this setting."),
        p("The listing evaluates that bound next to the BB84 rate 1 − 2h(Q) and finds where each reaches zero."),
        math([
          "import numpy as np",
          "",
          "def h(x):",
          "    return 0.0 if x <= 0 or x >= 1 else -x*np.log2(x) - (1-x)*np.log2(1-x)",
          "",
          "def r_bb84(Q):                  # Shor–Preskill rate 1 − 2h(Q)",
          "    return 1 - 2*h(Q)",
          "",
          "def r_di(Q):                    # Acín et al. 2007, eqs (2)–(3)",
          "    S = 2*np.sqrt(2)*(1 - 2*Q)  # depolarised correlations",
          "    x = (S/2)**2 - 1",
          "    return 1 - h(Q) - h((1 + np.sqrt(x))/2) if x > 0 else -1.0",
          "",
          "def zero(f, lo=1e-4, hi=0.2):",
          "    for _ in range(100):",
          "        mid = (lo + hi)/2",
          "        lo, hi = (mid, hi) if f(mid) > 0 else (lo, mid)",
          "    return mid",
          "",
          "for Q in (0.01, 0.03, 0.05):",
          "    print(f'Q={Q:.2f}  BB84 {r_bb84(Q):.3f}  DI {r_di(Q):.3f}')",
          "print(f'thresholds: BB84 {zero(r_bb84):.4f}  DI {zero(r_di):.4f}')",
        ], "Run on 22 December 2026 with NumPy 2.5.3. Output: Q=0.01 BB84 0.838 DI 0.777; Q=0.03 BB84 0.611 DI 0.470; Q=0.05 BB84 0.427 DI 0.225; thresholds: BB84 0.1100 DI 0.0715."),
        table(
          ["Error rate Q", "CHSH value S", "Device-independent rate", "BB84 rate 1 − 2h(Q)"],
          [
            ["0%", "2.828", "1.000", "1.000"],
            ["1%", "2.772", "0.777", "0.838"],
            ["3%", "2.659", "0.470", "0.611"],
            ["5%", "2.546", "0.225", "0.427"],
            ["7%", "2.432", "0.015", "0.268"],
          ],
          "Computed in NumPy from the formulas above. Device independence costs rate at every error level and lowers the tolerable error from 11.0% to 7.15%, where S has fallen to 2.424."
        ),
        callout("What the bound depends on", "In the formula, Eve’s information is a function of S alone: nothing about the internal workings of the devices enters. That is the sense in which the result is device-independent, and it is why the abstract of Acín and colleagues speaks of a bound on Eve’s Holevo information as a function of the Bell violation. Scarani and colleagues’ review already notes that Ekert’s view allows the assumptions about Alice’s and Bob’s devices to be reduced. The price, in the table above, is a lower rate at every error level."),
      ],
    },
    {
      id: "distance",
      heading: "Distance: a limit no protocol can beat without repeaters",
      blocks: [
        p("Fibre loss is exponential in length. Scarani and colleagues give the transmittance as t = 10^(−αℓ/10) and quote α of about 0.2 dB/km near 1550 nm for Corning SMF-28 fibre, adding that it must be measured in any experiment. Lo, Curty and Qi and Lucamarini and colleagues both use 0.2 dB/km in their simulations, and I use the same value below."),
        p("Pirandola, Laurenza, Ottaviani and Banchi proved how much secret key any point-to-point protocol can extract from a pure-loss channel of transmissivity η without a repeater: −log₂(1 − η) bits per channel use, their equation (19). For high loss this becomes η/ln 2 ≈ 1.44η, their equation (20). The bound is not a property of BB84 or any device; it is a property of the channel."),
        table(
          ["Fibre length", "Loss", "η", "Bound −log₂(1 − η)", "Upper limit at 10⁹ pulses/s"],
          [
            ["50 km", "10 dB", "0.1", "0.152", "1.5 × 10⁸ bits/s"],
            ["100 km", "20 dB", "0.01", "0.0145", "1.4 × 10⁷ bits/s"],
            ["200 km", "40 dB", "10⁻⁴", "1.44 × 10⁻⁴", "1.4 × 10⁵ bits/s"],
            ["300 km", "60 dB", "10⁻⁶", "1.44 × 10⁻⁶", "1,443 bits/s"],
            ["400 km", "80 dB", "10⁻⁸", "1.44 × 10⁻⁸", "14 bits/s"],
            ["500 km", "100 dB", "10⁻¹⁰", "1.44 × 10⁻¹⁰", "0.14 bits/s"],
          ],
          "The repeaterless bound at 0.2 dB/km, computed in NumPy. The 10⁹ pulses per second is an illustrative source rate, not a device figure. Real systems sit below the bound."
        ),
        p("Every 100 km of fibre costs a factor of 10⁴ in the bound once loss is high. Two ideas change the picture. MDI-QKD, discussed with the attacks below, puts the measurement in the middle; Lo, Curty and Qi’s abstract claims it doubles the secure distance with conventional lasers, and their simulation tolerates more than 40 dB, which they equate to 200 km of fibre."),
        p("Twin-field QKD goes further. Lucamarini, Yuan, Dynes and Shields have Alice and Bob each send a phase-randomised optical field to a central station where the two interfere. Each field crosses only half the link, and half the fibre has transmittance √η; the authors show the key rate scaling with the square root of the channel transmittance, the same dependence as a quantum repeater, where conventional QKD scales linearly with η. Their simulations show ideal TF-QKD overcoming the repeaterless bound after 200 km and a realistic version after 340 km of standard fibre. They also state that a rigorous proof of unconditional security was beyond the scope of that paper; their argument rests on an explicit assumption."),
        example(
          "How much √η buys",
          "At 200 km, η = 10⁻⁴ so √η = 0.01. The bound is 1.44 × 10⁻⁴. The ratio √η / bound is 69.",
          "At 340 km, η = 10^(−6.8) and the ratio is about 1,741. At 500 km, √η = 10⁻⁵ against a bound of 1.44 × 10⁻¹⁰: a ratio of about 69,000.",
          "These ratios compare scaling laws only. A real twin-field system has its own constant factors and noise, which is why the authors’ realistic crossover sits at 340 km rather than at the first distance where √η exceeds the bound.",
          "Without true repeaters, the other long-distance routes are trusted relay nodes, which the NSA notes add cost and insider risk, and satellites, covered in the networking lesson."
        ),
      ],
    },
    {
      id: "attacks",
      heading: "Practical attacks: where real systems differ from the proof",
      blocks: [
        p("A security proof is about a model of the devices. Scarani and colleagues put the consequence plainly: implementations must be proved free of unwanted information leakage through side channels. The attacks below target a gap between the model and the hardware, not the quantum mechanics."),
        h3("Multi-photon pulses and photon-number splitting"),
        p("Many systems replace the single-photon source by an attenuated laser. The photon number in each pulse then follows a Poisson distribution with mean μ, so some pulses carry two or more photons. Eve can, in principle, split off one photon from such a pulse and keep it, leaving the rest to reach Bob undisturbed. The review describes this photon-number-splitting attack and notes that it had actually been anticipated years earlier."),
        example(
          "How many pulses are dangerous?",
          "With μ = 0.1: P(0) = 0.9048, P(1) = 0.0905, P(n ≥ 2) = 0.00468. Of the pulses that contain any light, 4.9% carry two or more photons.",
          "With μ = 0.5: P(0) = 0.6065, P(1) = 0.3033, P(n ≥ 2) = 0.0902. Of the non-empty pulses, 22.9% are multi-photon.",
          "Raising μ gives more non-empty pulses (39% instead of 9.5%) but a much larger share that Eve could split.",
          "Scarani and colleagues state the outcome as a scaling law: without countermeasures the extractable key from attenuated lasers falls roughly as t², against t for a true single-photon source. At t = 10⁻³ (150 km at 0.2 dB/km) that is a factor of 1,000."
        ),
        p("Two countermeasures appear in the review. SARG04 codes the bit in the basis rather than in the state, which the review says makes it more robust against photon-number splitting and improves the scaling to about t^(3/2), which is 3.2 × 10⁻⁵ at t = 10⁻³. Decoy states restore linear scaling; in them Alice varies the pulse intensity so that the gain and error rate can be estimated for each photon number, as Lo, Curty and Qi describe their use. The BB84 project lesson runs the decoy-state numbers in detail. The review also warns that the source intensity itself must be controlled: in a footnote it says that sending 2µ instead of µ would spoil all security."),
        h3("Blinded detectors"),
        p("Lydersen, Wiechers, Wittmann, Elser, Skaar and Makarov showed experimentally that the single-photon detectors in two commercially available QKD systems could be fully remote-controlled with specially tailored bright illumination. Their abstract says this made it possible to acquire the full secret key without leaving a trace, with an eavesdropping apparatus built from off-the-shelf parts, and that the weakness is likely present in most systems that detect single photons with avalanche photodiodes. Nothing in BB84 was wrong; the detector simply did not behave like the detector in the proof."),
        h3("Light sent into Alice’s box"),
        p("Trojan-horse attacks send light into the legitimate equipment through the link to probe it. The review says that for two-way plug-and-play systems such attacks must be monitored actively, while one-way setups can block them with passive optical isolators."),
        table(
          ["Gap between model and device", "Attack", "Response named in the sources"],
          [
            ["Pulses sometimes hold 2+ photons", "Photon-number splitting", "Decoy states; SARG04 (Scarani et al.)"],
            ["Source intensity not as assumed", "Exploiting a wrong μ", "Control the intensity; 2µ instead of µ would spoil security (Scarani et al.)"],
            ["Detector can be driven by bright light", "Detector control (Lydersen et al.)", "MDI-QKD removes all detector side channels (Lo, Curty and Qi)"],
            ["Light can enter the sender’s optics", "Trojan horse", "Active monitoring (plug-and-play) or optical isolators (one-way) (Scarani et al.)"],
            ["Devices not as modelled at all", "Any of the above", "Device-independent QKD, at lower rate (Acín et al.)"],
          ],
          "Practical attacks and countermeasures, as described in the sources listed."
        ),
        p("MDI-QKD was built as an answer to detector attacks. In Lo, Curty and Qi’s scheme Alice and Bob each send weak BB84-encoded pulses to a relay, Charlie, who performs a Bell-state measurement and announces which events succeeded. They state that Charlie’s detection system can be arbitrarily flawed without compromising security, and that their simplest version assumes almost perfect state preparation by Alice and Bob. The trust has moved from the detectors, which are hard to verify, to the sources, which the authors argue can be checked in the lab."),
      ],
    },
    {
      id: "authentication",
      heading: "Authentication and the key budget",
      blocks: [
        p("QKD’s public discussion, sifting, error estimation and error correction all run over an ordinary classical channel. If that channel is not authenticated, Eve can sit in the middle and run one QKD session with Alice and another with Bob, and no error rate reveals her. Scarani and colleagues state that the classical channel needs to be authenticated, that unconditionally secure authentication requires an initial shared secret, and that QKD therefore expands a short secret key into a long one. They add that breaking the authentication after a round does not threaten the key already produced."),
        p("The NSA makes the same point from a policy angle: QKD does not provide a means to authenticate the transmission source, so that still requires asymmetric cryptography or preplaced keys. QKD grows a secret; it cannot start one."),
        example(
          "What a QKD link can actually feed",
          "Take the repeaterless bound at 100 km with an illustrative 10⁹ pulses per second: at most 1.45 × 10⁷ secret bits per second, and real systems produce less.",
          "A one-time pad on a 1 Gb/s data link needs 10⁹ key bits per second. Even at the bound, QKD supplies 1.45% of that. One-time pads on bulk traffic are out of reach at this distance.",
          "Refreshing a 256-bit AES key once per second needs 256 bits per second. At 300 km the bound with the same source is 1,443 bits per second, so one refresh per second would use 18% of the theoretical maximum.",
          "This is why the key rate, not the existence of a protocol, decides what a link is useful for. Using QKD key to refresh a symmetric cipher trades the one-time pad’s perfect secrecy for the cipher’s computational security, which matters for the comparison with post-quantum methods."
        ),
        p("Error correction also costs key. Scarani and colleagues suggest that theoretical estimates add 10–20% to the bits removed for error correction, to reflect real codes. With that allowance, a factor of 1.15 on h(Q), the secret fraction at Q = 3% drops from 1 − 2h = 0.611 to 1 − 2.15h = 0.582."),
      ],
    },
    {
      id: "pqc",
      heading: "QKD and post-quantum cryptography",
      blocks: [
        p("The other answer to the quantum threat replaces the vulnerable mathematics instead of the channel. NIST released its first three finalised post-quantum standards on 13 August 2024: FIPS 203 (ML-KEM, from CRYSTALS-Kyber) as the primary standard for general encryption, FIPS 204 (ML-DSA, from CRYSTALS-Dilithium) as the primary standard for digital signatures, and FIPS 205 (SLH-DSA, from SPHINCS+) as a backup signature scheme built on a different mathematical approach. NIST encouraged administrators to start integrating them immediately, because full integration will take time. The post-quantum lesson covers the algorithms."),
        p("For symmetric ciphers the quantum threat is Grover’s search, which needs about (π/4)·2^(k/2) oracle calls for a k-bit key. I computed 3.4 × 10⁹ calls for k = 64, 1.4 × 10¹⁹ for k = 128 and 2.7 × 10³⁸ for k = 256. Even at an illustrative one microsecond per call, a 128-bit key takes about 459,000 years of sequential search. Grover halves the exponent; it does not reduce it to a polynomial. That is the difference from Shor’s algorithm, which, as the Shor lesson shows, factors in polynomial time."),
        table(
          ["", "QKD", "Post-quantum cryptography"],
          [
            ["Security rests on", "Quantum mechanics plus devices that match their model", "Hardness of problems such as module lattices, and correct implementation"],
            ["Runs on", "Dedicated optical hardware and fibre or free-space links", "Ordinary computers and networks, as software"],
            ["Authentication", "Needs it from elsewhere (asymmetric crypto or preplaced keys, per NSA)", "Provides signatures (ML-DSA, SLH-DSA)"],
            ["Distance", "Repeaterless bound −log₂(1 − η) per pulse", "None"],
            ["Known failure modes", "Implementation attacks such as detector control; denial of service", "A future mathematical break, hence a backup signature family"],
          ],
          "A comparison drawn from the sources cited in this lesson: NIST for the standards, the NSA for its listed QKD limitations, Pirandola and colleagues for distance, Lydersen and colleagues for detector control."
        ),
        p("The NSA states its position directly. It lists five limitations of QKD: no source authentication, the need for special-purpose equipment that cannot be implemented in software, infrastructure costs and insider risks from trusted relays, the difficulty of validating real security against theoretical claims, and denial of service as a significant risk. It considers post-quantum cryptography a more cost-effective and easily maintained solution, and says it does not support QKD for protecting National Security Systems unless those limitations are overcome. That is one agency’s view for its own systems; the comparison table shows the trade-offs behind it."),
        callout("Two threats, two fixes", "Shor’s algorithm breaks RSA and elliptic-curve key exchange, and the fix is new public-key algorithms (or QKD on links where it is practical). Grover’s algorithm weakens symmetric keys by halving the exponent, and the fix is longer keys. QKD addresses only the key-exchange part, and only between parties with a physical link."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Claim", "What the numbers and sources say"],
          [
            ["QKD encrypts data", "It produces key. A cipher, such as a one-time pad or a symmetric cipher, uses it."],
            ["Security is proved, so products are secure", "Proofs cover models. Lydersen and colleagues showed that the detectors of two commercial systems could be remote-controlled so as to acquire the full key."],
            ["An attack that stays under 25% error is safe", "The halfway attack gives Eve 85% correct guesses at 25% error; partial attacks give her information at any error rate. Only the 11% general threshold counts."],
            ["A better protocol can beat loss", "No repeaterless protocol exceeds −log₂(1 − η) bits per pulse (Pirandola and colleagues). Twin-field QKD, with a measuring station in the middle, is reported by its authors to overcome it in simulation beyond 200 km (ideal) and 340 km (realistic)."],
            ["Entanglement makes keys travel faster than light", "Key bits only become usable after the classical comparison of settings."],
            ["QKD needs no prior secret", "Authentication needs a short initial secret; QKD expands it."],
            ["QKD and post-quantum cryptography compete for the same job", "PQC also provides signatures and runs in software. QKD provides key on physical links only."],
          ],
          "Misconceptions, each answered by a number computed above or a source named in the lesson."
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems with worked answers",
      blocks: [
        check(
          ["P1. Eve applies the halfway-basis attack to 20% of the qubits and leaves the rest alone. What error rate does she cause, and what general secret fraction is left?", "Attacked qubits show a 25% error rate in the sifted key, so the overall rate is 0.2 × 0.25 = 5%. The general rate is 1 − 2h(0.05) = 1 − 2 × 0.286 = 0.427, so 42.7% of the sifted key survives as secret key, though Eve guessed 85% of the attacked bits."],
          ["P2. In the 2-bit one-time-pad example, the key is drawn only from {00, 11}, each with probability 1/2. What does a ciphertext 00 now tell the attacker?", "Ciphertext 00 arises from message 00 with key 00 (probability 0.5 × 0.5 = 0.25) or message 11 with key 11 (0.125 × 0.5 = 0.0625). So P(c = 00) = 0.3125, and P(m = 00 | c = 00) = 0.25/0.3125 = 0.8, P(m = 11 | c = 00) = 0.2. Messages 01 and 10 are ruled out. The posterior no longer equals the prior (0.5, 0.25, 0.125, 0.125): a key that is not uniform leaks."],
          ["P3. In the six-state protocol Eve intercepts and resends 30% of the qubits, choosing among the three bases at random. What error rate appears? What would the same attack cause in BB84?", "In six-state, an intercepted qubit gives an error with probability (2/3) × (1/2) = 1/3, so 0.3 × 1/3 = 10%. In BB84 the per-qubit error is (1/2) × (1/2) = 1/4, so 0.3 × 1/4 = 7.5%. The extra basis makes the same attack more visible."],
          ["P4. In the B92 scheme with |0⟩ and |+⟩, Alice sends 40,000 ideal single photons over a lossless, noiseless channel. About how many key bits do Alice and Bob keep, and how many are wrong?", "Each photon gives a conclusive result with probability ½ × ½ = 0.25, so about 10,000 bits. A wrong conclusion would need Bob to see 1 in Z from |0⟩ or − in X from |+⟩, both of probability 0, so none are wrong."],
          ["P5. Alice measures her half of |Φ⁺⟩ at angle 0 and Bob at π/3. What is the probability that they agree, and what correlation E would the CHSH test record?", "P(agree) = cos²(π/6) = 0.75, so P(disagree) = 0.25 and E = 0.75 − 0.25 = 0.5 = cos(π/3)."],
          ["P6. At a 2% error rate with depolarised correlations, compare the device-independent key rate with the BB84 rate.", "S = 2√2 × (1 − 0.04) = 2.715. The device-independent rate is 1 − h(0.02) − h((1 + √((S/2)² − 1))/2) = 0.612. The BB84 rate is 1 − 2h(0.02) = 0.717. Device independence keeps 0.612/0.717 = 85% of the BB84 key at this error rate."],
          ["P7. A link has 250 km of fibre at 0.2 dB/km and an illustrative source of 2.5 × 10⁹ pulses per second. What is the most secret key any repeaterless protocol could deliver?", "Loss is 50 dB, so η = 10⁻⁵. The bound is −log₂(1 − 10⁻⁵) = 1.4427 × 10⁻⁵ bits per pulse, close to 1.44η. Times 2.5 × 10⁹ gives at most about 36,000 secret bits per second."],
          ["P8. A weak-pulse source runs at μ = 0.2. What fraction of non-empty pulses carries two or more photons?", "P(0) = e^(−0.2) = 0.8187 and P(1) = 0.2e^(−0.2) = 0.1637, so P(n ≥ 1) = 0.1813 and P(n ≥ 2) = 0.0175. The fraction is 0.0175/0.1813 = 9.7%. That lies between the 4.9% at μ = 0.1 and the 22.9% at μ = 0.5 computed in the lesson."],
          ["P9. Why does the toy partial-intercept attack allow key up to 17% error while the general analysis stops at 11%?", "The toy result assumes Eve gains exactly I_E = 2Q, which is true only for that attack. Shor and Preskill bound Eve’s information for every attack quantum mechanics allows, which costs a second h(Q) and gives 1 − 2h(Q). Alice and Bob cannot know which attack was used, so only the general rate is safe."],
          ["P10. How many Grover oracle calls does a 128-bit key need, and why is the usual response to Grover longer keys rather than new algorithms?", "(π/4) × 2⁶⁴ = 1.45 × 10¹⁹ calls. Grover takes the exponent from k to k/2, so doubling the key length restores the original exponent. Shor’s algorithm, by contrast, breaks RSA and elliptic-curve schemes in polynomial time, which no key length fixes."],
          ["P11. A QKD link delivers 1,443 secret bits per second. How long does it take to collect the key for a one-time pad on a 2 MB file?", "2 MB is 2 × 10⁶ × 8 = 1.6 × 10⁷ bits. At 1,443 bits per second that is 1.6 × 10⁷ / 1,443 = 11,088 seconds, about 3.1 hours, for a single file."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/abs/2003.06557", publisher: "C. H. Bennett and G. Brassard, arXiv:2003.06557 (scan of the 1984 Bangalore proceedings paper)", note: "Opened 22 December 2026 (abstract page). Checked the abstract: single quantum systems such as polarised photons, eavesdropping causing detectable disturbance, key distribution without a prior shared secret, and a coin-tossing protocol that can be subverted with the Einstein–Podolsky–Rosen effect; and the comment line: proceedings of the International Conference on Computers, Systems and Signal Processing, Bangalore, India, 1984, pages 175–179, retypeset in Theoretical Computer Science 560 (2014)." },
    { title: "Simple proof of security of the BB84 quantum key distribution protocol (full text)", url: "https://arxiv.org/pdf/quant-ph/0003004", publisher: "P. W. Shor and J. Preskill, arXiv:quant-ph/0003004", note: "Opened 22 December 2026 (full PDF). Checked that CSS codes correcting random bit and phase errors encode [1 − 2H(δ)]n qubits, and the statement that the protocol works as long as the measured bit and phase error rates are below 11%, where the Shannon rate 1 − 2H(δ) hits 0." },
    { title: "The security of practical quantum key distribution (full text)", url: "https://arxiv.org/pdf/0802.4155", publisher: "V. Scarani, H. Bechmann-Pasquinucci, N. J. Cerf, M. Dušek, N. Lütkenhaus, M. Peev, arXiv:0802.4155", note: "Opened 22 December 2026 (PDF). Checked the three families by detection scheme (II.D.1); every prepare-and-measure scheme has an entanglement-based translation (II.B.2); BBM and E91 equivalence; six-state protocol and Lo’s 2001 proof, worse under loss; B92 secure only with another signal present; SARG04 coding the bit in the basis; GG02, COW and DPS; the intercept-resend example with Q = p/4, I_E = 2Q and about 17%; PNS anticipated, t² versus t scaling, SARG04 t^(3/2), decoy states restoring linear scaling; 2µ instead of µ spoiling security (footnote 32); Trojan horse monitoring versus isolators (II.H.2); side-channel leakage (II.C.1); authentication needing an initial secret and QKD as key expansion (II.B.1); 10–20% extra for error correction (III.B.1); t = 10^(−αℓ/10) and about 0.2 dB/km near 1550 nm for SMF-28 (II.F.1)." },
    { title: "Device-independent security of quantum cryptography against collective attacks (full text)", url: "https://arxiv.org/pdf/quant-ph/0702152", publisher: "A. Acín, N. Brunner, N. Gisin, S. Massar, S. Pironio, V. Scarani, arXiv:quant-ph/0702152 (Phys. Rev. Lett. 98, 230501)", note: "Opened 22 December 2026 (abstract page for authors and DOI, and full PDF). Checked the rate r ≥ 1 − h(Q) − h((1 + √((S/2)² − 1))/2) from equations (2) and (3), the correlations S = 2√2(1 − 2Q) used for the comparison, and the reported critical error rate of about 7.1% against about 11% under the usual assumptions." },
    { title: "Measurement-device-independent quantum key distribution (full text)", url: "https://arxiv.org/pdf/1109.1473", publisher: "H.-K. Lo, M. Curty, B. Qi, arXiv:1109.1473 (Phys. Rev. Lett. 108, 130503)", note: "Opened 22 December 2026 (full PDF, plus the abstract page for authors). Checked the claims that MDI-QKD removes all detector side channels and doubles the secure distance with conventional lasers; the untrusted relay performing a Bell-state measurement whose detectors can be arbitrarily flawed; the assumption of almost perfect state preparation; decoy states to estimate gain and error rate per photon number; simulation at 0.2 dB/km tolerating more than 40 dB (200 km)." },
    { title: "Overcoming the rate-distance barrier of quantum key distribution without using quantum repeaters (full text)", url: "https://www.arxiv.org/pdf/1811.06826", publisher: "M. Lucamarini, Z. L. Yuan, J. F. Dynes, A. J. Shields, arXiv:1811.06826", note: "Opened 22 December 2026 (full PDF; author list checked on the ar5iv rendering). Checked: phase-randomised fields from two sites combined at a central station; key rate scaling with the square root of the transmittance, like a quantum repeater, versus linear scaling for conventional QKD; ideal TF-QKD beating the repeaterless bound after 200 km and a realistic version after 340 km; distances normalised to 0.2 dB/km; the statement that a rigorous proof of unconditional security was beyond the paper’s scope." },
    { title: "Fundamental limits of repeaterless quantum communications (full text)", url: "https://arxiv.org/pdf/1510.08863", publisher: "S. Pirandola, R. Laurenza, C. Ottaviani, L. Banchi, arXiv:1510.08863 (Nature Communications, DOI 10.1038/ncomms15043)", note: "Opened 22 December 2026 (full PDF and the abstract page). Checked the secret-key capacity of the lossy channel, −log₂(1 − η) bits per channel use (equation 19), and its high-loss form η/ln 2 ≈ 1.44η (equation 20). The distance table on this page was computed here at 0.2 dB/km." },
    { title: "Hacking commercial quantum cryptography systems by tailored bright illumination", url: "https://arxiv.org/abs/1008.4593", publisher: "L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar, V. Makarov, arXiv:1008.4593 (DOI 10.1038/NPHOTON.2010.214)", note: "Opened 22 December 2026 (abstract page). Checked that detectors in two commercially available QKD systems were fully remote-controlled by tailored bright illumination, making it possible to acquire the full secret key tracelessly, with off-the-shelf components, and that the weakness is likely present in most systems using avalanche photodiodes. The abstract does not name the systems, so this page does not either." },
    { title: "NIST releases first 3 finalized post-quantum encryption standards", url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards", publisher: "NIST news, 13 August 2024", note: "Opened 22 December 2026. Checked the release date; FIPS 203 (ML-KEM, from CRYSTALS-Kyber) for general encryption; FIPS 204 (ML-DSA, from CRYSTALS-Dilithium) and FIPS 205 (SLH-DSA, from SPHINCS+) for signatures, with SLH-DSA as a backup using a different mathematical approach; and the advice to start integrating them immediately because full integration will take time." },
    { title: "Quantum Key Distribution (QKD) and Quantum Cryptography (QC)", url: "https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/", publisher: "U.S. National Security Agency", note: "Opened 22 December 2026. Checked the five listed limitations (no source authentication, special-purpose equipment not implementable in software, trusted-relay costs and insider risk, difficulty of security validation, denial of service), the view that post-quantum cryptography is more cost-effective and easily maintained, and that the NSA does not support QKD for National Security Systems unless the limitations are overcome." },
  ],
};
