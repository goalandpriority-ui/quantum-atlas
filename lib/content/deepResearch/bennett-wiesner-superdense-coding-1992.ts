import type { DeepProfile } from "../deepTypes";

export const bennettWiesnerSuperdenseCoding1992Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The reachability theorem: what touching one half of a singlet can and cannot do",
      body: [
        "Most accounts of superdense coding start from the four Bell states and skip the question Bennett and Wiesner actually posed. Their letter begins with a set: all two-particle states that can be made from a singlet by doing something to the first particle only, which they call the treated particle. Their answer is that this set is exactly the set of states in which the second, untreated particle has a completely random spin along every axis. In density-matrix language, the reduced state of the untreated particle must be I/2. The communication scheme is a corollary of that characterization.",
        "Write a two-particle pure state as a|↑↑⟩ + b|↑↓⟩ + c|↓↑⟩ + d|↓↓⟩, treated particle first. The untreated particle sees spin up with probability |a|² + |c|² and spin down with probability |b|² + |d|², and the coherence between those two outcomes is ab* + cd*. The reachability condition is therefore three equations: |a|² + |c|² = ½, |b|² + |d|² = ½, and ab* + cd* = 0. The letter writes the same conditions in its own labelling and shows that the more general case, with an ancilla interacting with the treated particle, gives the same constraint on the untreated side.",
        "The family is small. A unitary on one spin-½ particle has four real parameters, and because the singlet’s amplitude grid is invertible, each reachable state fixes its unitary uniquely (the calculation below uses this), so the reachable pure states form a four-parameter family inside the seven real parameters of a normalized two-particle state. The letter describes it with five real angles tied by one linear relation, which also leaves four. It is not a subspace: the singlet and (|↑↓⟩ + |↓↑⟩)/√2 are both reachable, but their normalized sum is |↑↓⟩, in which the untreated particle is definitely down.",
        "The table applies the test to six states. It was computed for this page with NumPy; each row reports the untreated particle’s probability of spin up and its coherence term.",
      ],
      table: {
        caption: "Reachability test for candidate states (QuantumAtlas calculation, 29 December 2026). Reachable means the untreated particle’s reduced state is exactly I/2.",
        headers: ["State (treated particle first)", "P(untreated ↑)", "Coherence ab* + cd*", "Reachable from the singlet?"],
        rows: [
          ["(|↑↑⟩ + |↑↓⟩ + |↓↑⟩ − |↓↓⟩)/2", "0.5", "0", "Yes"],
          ["(|↑↓⟩ + |↓↑⟩)/√2", "0.5", "0", "Yes (180° rotation about z)"],
          ["(|↑↑⟩ + |↓↓⟩ + |↑↓⟩ + |↓↑⟩)/2", "0.5", "0.5", "No"],
          ["(|↑↑⟩ + |↑↓⟩)/√2, which is |↑⟩ times (|↑⟩ + |↓⟩)/√2", "0.5", "0.5", "No"],
          ["|↑↑⟩", "1", "0", "No"],
          ["√0.9 |↑↑⟩ + √0.1 |↓↓⟩", "0.9", "0", "No"],
        ],
      },
      after: [
        "The third and fourth rows matter most. They pass the equal-weight test, so a z measurement on the untreated particle looks random, but their coherence term is 0.5, which means an x measurement on the untreated particle is no longer random. The letter’s requirement covers the x and y statistics as well as z for exactly this reason.",
      ],
    },
    {
      heading: "Worked example: building one reachable state, and pricing one unreachable one",
      body: [
        "Take the first row, P = (|↑↑⟩ + |↑↓⟩ + |↓↑⟩ − |↓↓⟩)/2, chosen for this page because it is not one of the four Bell states. Step 1: arrange the amplitudes in a 2 × 2 grid, rows for the treated particle and columns for the untreated one. P gives the grid (1, 1; 1, −1)/2 and the singlet gives (0, 1; −1, 0)/√2.",
        "Step 2: an operation U on the treated particle multiplies the grid from the left, so the required U is the P grid times the inverse of the singlet grid. NumPy gives U = (1, −1; −1, −1)/√2. Step 3: check that U is unitary, which it is (U times its conjugate transpose is the identity), and that applying it to the singlet gives P exactly, which it does. Step 4: read U as a rotation. After removing a global phase of i, it is a 180° rotation about the axis (−x + z)/√2, a direction halfway between −x and +z. So P is reachable, and it takes one rotation, the same kind of operation as the letter’s rotations about z, x and y but about a tilted axis.",
        "Now the unreachable state |↑↑⟩, the example the letter itself gives. Suppose Bob could choose between leaving the singlet alone and turning it into |↑↑⟩, without sending anything. Alice measures her untreated particle along z. With the singlet she sees ↑ half the time; after the forbidden operation she would see ↑ every time. If she guesses “Bob acted” whenever she sees ↑, she is right with probability ½ × 1 + ½ × ½ = 0.75 when Bob picks each option with equal chance. A 75% guess with nothing sent would be a signal faster than any messenger, which is why the theorem has to exclude the state, and why the letter mentions it.",
        "The four Bell states are what remain when one asks for reachable states that are also mutually orthogonal. Applying the identity, Z, X and Y to the treated particle of the singlet gives four states whose pairwise overlaps all came out exactly 0 in the same check, and each is recovered by the joint measurement with probability 1.",
      ],
    },
    {
      heading: "How many messages fit: n² for equal dimensions, and the m-by-n count",
      body: [
        "The second half of the letter, which it credits to suggestions from Asher Peres, Benjamin Schumacher and William Wootters, generalizes the count. For a pair of n-state particles in a maximally entangled state, operations on one particle can reach n² orthogonal joint states, so one transmitted particle carries 2log₂n bits once its partner is at the receiver. For qutrits that is 9 states and about 3.17 bits; for four-level systems 16 states and 4 bits.",
        "The letter also covers the case where Bob’s particle has m levels and Alice’s retained particle has n. If m ≥ n, Bob’s operations reach states spanning the whole mn-dimensional joint space; if m < n they stay inside a smaller subspace. The text layer of the course copy we read loses the superscripts in this passage, so rather than quote the formula we checked the count directly: we started from a maximally entangled state of the smaller dimension, applied 400 random unitaries to Bob’s particle and measured the rank of the resulting set of vectors.",
      ],
      table: {
        caption: "Dimension of the span of states reachable by random unitaries on Bob’s m-level particle (QuantumAtlas NumPy calculation, 29 December 2026, 400 random unitaries per row).",
        headers: ["Bob’s levels m", "Alice’s levels n", "Joint dimension mn", "Span reached", "Equals m × min(m, n)?"],
        rows: [
          ["2", "2", "4", "4", "Yes"],
          ["2", "3", "6", "4", "Yes"],
          ["3", "2", "6", "6", "Yes"],
          ["2", "4", "8", "4", "Yes"],
          ["4", "2", "8", "8", "Yes"],
          ["3", "3", "9", "9", "Yes"],
        ],
      },
      after: [
        "The pattern is that Bob’s m-level particle can never address more than m² states, however large Alice’s partner is, and never more than the mn states that exist. A bigger partner does not help a small transmitted particle, and a small partner caps what a big transmitted particle can gain.",
      ],
    },
    {
      heading: "The round trip, the off-peak argument and Schumacher’s backward bit",
      body: [
        "In the letter Alice both prepares and decodes. She keeps one particle of the singlet, sends the other to Bob, and later receives it back. Two particles travel in all: one from Alice to Bob, then the same one back. So the two-bit message costs two transmissions, exactly what sending two bits in two ordinary particles would cost. The letter says plainly that the scheme is no more efficient in particles or transmissions than direct encoding.",
        "The saving is in timing. The first transmission does not depend on the message, so it can happen in advance. The letter’s example is a link used in off-peak hours to deliver halves of pairs, after which two-bit messages need only one transmission each at peak. As an illustration made for this page: a link that carries 1,000 particles per second over a two-hour peak delivers 7.2 million bits by direct encoding, or 14.4 million bits if 7.2 million pair halves were delivered earlier. The stock of pairs has to be stored until needed, which is the hard part in practice and is not discussed in the letter.",
        "The authors also give an interpretation they attribute to Benjamin Schumacher in a private communication. One bit travels forward in Bob’s treated particle; the other can be pictured as travelling backward in time from Bob to the source and then forward again in the untreated particle Alice kept. They add at once that this creates no opportunity for time travel or faster-than-light signalling, because the bit that goes “backward” means nothing without the other particle. It is a bookkeeping picture, not a claim about physics running backward.",
      ],
    },
    {
      heading: "Worked example: the active intermediary, traced particle by particle",
      body: [
        "The letter’s security paragraph is short: the two bits are unintelligible to anyone without Alice’s particle, but an active adversary who intercepts everything to and from Bob could impersonate each party. Here we trace that attack exactly, on four qubits, for all four messages. Call the adversary Eve. Step 1: Alice prepares a singlet on particles A₁ (to be sent) and A₂ (kept). Eve prepares her own singlet on E₁ and E₂. Step 2: Eve intercepts A₁ and sends E₁ to Bob instead. Bob cannot tell, because any half of a singlet looks the same, I/2. Step 3: Bob applies his chosen operation to E₁ and sends it back. Step 4: Eve intercepts it and makes the joint measurement on E₁ and E₂, learning Bob’s two bits with certainty. Step 5: Eve applies the same operation to A₁ and forwards it to Alice. Step 6: Alice makes her joint measurement on A₁ and A₂ and also reads Bob’s message with certainty.",
        "The listing below runs the trace. For every message, Eve reads the right answer with probability 1 and Alice still reads the right answer with probability 1, so neither honest party sees any error. That is the sense in which the letter calls the privacy illusory.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3: the intercept-and-substitute attack on the 1992 round-trip scheme, all four messages.",
        lines: [
          "import numpy as np",
          "u, d = np.eye(2)",
          "S = (np.kron(u, d) - np.kron(d, u)) / np.sqrt(2)          # singlet, sent particle first",
          "P = {\"I\": np.eye(2), \"Z\": np.diag([1, -1]), \"X\": np.array([[0, 1], [1, 0]]),",
          "     \"Y\": np.array([[0, -1j], [1j, 0]])}",
          "bell = {k: np.kron(U, np.eye(2)) @ S for k, U in P.items()}  # the four reachable states",
          "def on(U, q):                                               # U on qubit q of 4",
          "    m = [np.eye(2)] * 4; m[q] = U",
          "    return np.kron(np.kron(m[0], m[1]), np.kron(m[2], m[3]))",
          "def read(psi, a, b):                                        # Bell measurement on qubits a, b",
          "    T = np.moveaxis(psi.reshape(2, 2, 2, 2), [a, b], [0, 1]).reshape(4, 4)",
          "    return {k: round(float(np.sum(abs(v.conj() @ T) ** 2)), 6) for k, v in bell.items()}",
          "start = np.kron(S, S)       # qubits 0,1: Alice's pair (0 travels); 2,3: Eve's pair (2 goes to Bob)",
          "for k, U in P.items():",
          "    psi = on(U, 2) @ start          # Bob encodes on the particle Eve substituted",
          "    eve = read(psi, 2, 3)           # Eve decodes Bob's message",
          "    psi = on(P[max(eve, key=eve.get)], 0) @ psi   # Eve re-encodes on Alice's particle",
          "    print(k, \"Eve:\", max(eve, key=eve.get), eve[max(eve, key=eve.get)],",
          "          \" Alice:\", read(psi, 0, 1))",
          "# output:",
          "# I Eve: I 1.0  Alice: {'I': 1.0, 'Z': 0.0, 'X': 0.0, 'Y': 0.0}",
          "# Z Eve: Z 1.0  Alice: {'I': 0.0, 'Z': 1.0, 'X': 0.0, 'Y': 0.0}",
          "# X Eve: X 1.0  Alice: {'I': 0.0, 'Z': 0.0, 'X': 1.0, 'Y': 0.0}",
          "# Y Eve: Y 1.0  Alice: {'I': 0.0, 'Z': 0.0, 'X': 0.0, 'Y': 1.0}",
        ],
      },
      after: [
        "The defence the letter names is public testing of part of the data. One simple test, chosen for this illustration: in some rounds, chosen at random afterwards, Bob measures the particle he received along z or x and Alice measures her kept particle along the same axis, and they compare in public. With a genuine singlet the results are opposite every time. Under Eve’s substitution, Bob’s particle is entangled with E₂, not with A₂, and the same calculation gives independent results, so each test round exposes Eve with probability ½. After k test rounds the chance of catching this particular attack is 1 − (½)ᵏ: 0.5 for one round, 0.96875 for five, 0.99902 for ten and 0.999999 for twenty. Real protocols must also handle smarter attacks and channel noise, which is why the letter defers to the key distribution literature rather than giving numbers of its own.",
      ],
    },
    {
      heading: "From up-conversion to interferometers: why the first experiment read three messages",
      body: [
        "The letter’s optical proposal used photon pairs from parametric down-conversion, with Bob’s four treatments built from a π phase shift and an exchange of beams, and Alice’s joint measurement done by up-conversion in a second crystal, which the authors expected to fail most of the time. The first experiment took a different route. Mattle, Weinfurter, Kwiat and Zeilinger, in a paper received on 22 November 1995 and published in Physical Review Letters in June 1996, used polarization-entangled 702 nm photon pairs from a BBO crystal pumped at 351 nm. Bob encoded with a half-wave plate and a quarter-wave plate, and Alice decoded with a beam splitter, polarizers and four single-photon detectors.",
        "Their analyser relied on two-photon interference at the beam splitter. It separated two of the Bell states from each other and from the remaining pair, but the last two states both send both photons to the same detector and give the same signal. So only three messages are distinguishable, one trit, worth log₂3 ≈ 1.585 bits. The authors reported reliabilities of 95% and 93% for the two separately identified states, signal-to-noise ratios of 14.8, 13.0 and 8.5, and, in a footnote, an actual channel capacity of 1.13 bits. As a demonstration they sent the character codes 75, 77 and 179, the first two being K and M in ASCII, as 15 trits instead of 24 bits.",
        "A small calculation for this page shows what the three-outcome analyser allows. If Bob uses all four messages equally often while two of them are merged at the detector, Alice learns 1.5 bits per photon. If Bob sends the two merged messages only half as often, priors of ⅓, ⅓, ⅙ and ⅙, the rate rises to log₂3 ≈ 1.585 bits; a Blahut–Arimoto optimization run for this page returns exactly these priors. Adding symmetric errors, with each message read correctly with probability r and errors split equally between the other two outcomes, gives 1.25 bits at r = 0.95, 1.20 at r = 0.94 and 1.15 at r = 0.93. This simple model, an illustration and not the authors’ analysis, lands close to their reported 1.13 bits.",
        "The 15-trit message also checks out: 3⁵ = 243, so five trits hold any code from 0 to 242; 75, 77 and 179 become 02210, 02212 and 20122 in base 3; and 15 trits carry 15 × log₂3 ≈ 23.8 bits, just under the 24 bits of three 8-bit characters Five trits per character therefore works only for codes below 243, which all three are.",
      ],
    },
    {
      heading: "The letter’s ideal next to what each experiment reported",
      body: [
        "Every experiment since 1996 is, in effect, a test of how well a platform performs the joint measurement the 1992 letter called infeasible. The table lists experiments opened for this page with each group’s reported capacity and the ideal for that group’s scheme. The last column, computed for this page, is the fraction of that ideal achieved.",
      ],
      table: {
        caption: "Reported dense-coding capacities against the ideal for each scheme. Reported values are the authors’; ideals and fractions computed for this page on 29 December 2026.",
        headers: ["Year", "Group and platform", "Messages used", "Ideal (bits)", "Reported (bits)", "Fraction of ideal"],
        rows: [
          ["1996", "Mattle, Weinfurter, Kwiat, Zeilinger; polarization-entangled photons", "3", "1.585", "1.13 (estimate from signal-to-noise)", "0.71"],
          ["2004", "Schaetz and coauthors, NIST; two ⁹Be⁺ ions, no post-selection", "4", "2", "1.16(1)", "0.58"],
          ["2008", "Barreiro, Wei, Kwiat; photons hyperentangled in polarization and orbital angular momentum", "4", "2", "1.630(6)", "0.815"],
          ["2018", "Hu and coauthors, USTC; path-polarization entangled ququarts", "5", "2.322", "2.09 ± 0.01", "0.90"],
        ],
      },
      after: [
        "The fractions should not be read as a ranking. The ion experiment counted every run without discarding any, and its two ions sat in one trap, so nothing travelled far; the NIST authors note it barely exceeds the 1.13-bit photonic figure and clearly exceeds the one-bit limit without entanglement. Barreiro, Wei and Kwiat report an average success probability of 94.8%; a symmetric-error model with four equally likely messages at that success rate gives 1.62 bits, close to their 1.630, which they reached with slightly uneven priors of 0.26 and 0.24. For the ions, averaging the four reported success probabilities (0.84, 0.84, 0.84, 0.87) gives 0.8475, and the same model gives 1.14 bits against the reported 1.16. Hu and coauthors explain that a complete four-dimensional Bell measurement is impossible with linear optics, so they grouped the sixteen states into seven classes and used five their analyser could separate; their 2.09 bits is above the two-bit maximum for qubits.",
      ],
    },
    {
      heading: "Where two bits per particle sits among the later capacity limits",
      body: [
        "The letter gives one number, two bits per spin-½ particle, and does not place it among bounds. Later work did, and the result is a ladder of limits for one transmitted two-level system.",
      ],
      table: {
        caption: "Bits per transmitted two-level system under different assumptions. Each value is from the named source; the d = 3 entry and the recomputed noisy-channel values are QuantumAtlas arithmetic.",
        headers: ["Setting", "Bits per transmitted system", "Source"],
        rows: [
          ["Qubit alone, best encoding and measurement", "1", "Consequence of Holevo’s theorem, as stated in IBM’s Basics of Quantum Information course"],
          ["Qubit plus one shared maximally entangled pair, perfect joint measurement", "2", "Bennett and Wiesner, 1992"],
          ["Photons, linear optics, one degree of freedom, deterministic analyser", "log₂3 ≈ 1.585", "Barreiro, Wei and Kwiat, 2008"],
          ["Photons, probabilistic analyser for all four Bell states", "at most 1 net (success at best 50%)", "Barreiro, Wei and Kwiat, 2008, citing Calsamiglia and Lütkenhaus, 1999"],
          ["Qutrit plus maximally entangled qutrit partner", "log₂9 ≈ 3.17", "Count from the 1992 letter; bits computed for this page"],
          ["Qubit depolarizing channel, x = 2/3, with entanglement", "0.2075", "Bennett, Shor, Smolin and Thapliyal, 1999; recomputed for this page"],
          ["Same channel, no entanglement (one-shot)", "0.0817", "Bennett, Shor, Smolin and Thapliyal, 1999; recomputed for this page"],
        ],
      },
      after: [
        "Bennett, Shor, Smolin and Thapliyal used dense coding through the noisy channel as the lower bound on the entanglement-assisted classical capacity and a teleportation-based simulation of the channel as the upper bound; for depolarizing channels the two meet, so dense coding is optimal there. Their capacity formula is C_E = 2log₂d − H_d²(1 − x(d² − 1)/d²), where H_d²(p) is the entropy of a d²-outcome distribution with one outcome at probability p and the rest sharing 1 − p equally. They also show that the ratio of assisted to unassisted capacity approaches d + 1 as the channel becomes very noisy, and that for an erasure channel prior entanglement exactly doubles the capacity, C_E = 2(1 − x)log d. So the factor of two in the 1992 letter is the noiseless case of a ratio that can be larger for noisy channels.",
      ],
    },
    {
      heading: "What the letter is often quoted as saying, and what it does say",
      body: [
        "Because the letter is short and its result is easy to state, several readings attached to it do not match the text.",
      ],
      bullets: [
        "“One qubit stores two bits.” The letter says two bits are encoded in one spin-½ particle provided its EPR twin is also available, and resolves the clash with the two-state limit through the round trip of both particles.",
        "“Dense coding doubles a channel’s capacity for free.” The letter says the scheme is no more efficient in particles or transmissions than direct encoding; the gain is only in moving half the traffic to an earlier time.",
        "“Dense coding is inherently secure.” The letter calls that appearance illusory and says public tests are needed, which makes it equivalent to earlier key distribution schemes.",
        "“The paper introduced the Holevo-bound argument.” It does not mention Holevo or capacity; those connections came from later work such as the 1999 entanglement-assisted capacity paper.",
        "“Bennett and Wiesner proposed the textbook circuit with a CNOT and a Hadamard.” The letter uses spin rotations and a joint measurement described in the four-state basis, with no circuit diagram; its experimental sketch is optical.",
      ],
      after: [
        "The 2019 review by Guo, Liu, Li and Guo shows how far the protocol travelled from the four-page letter: continuous-variable dense coding with optical modes, versions for many parties in networks, secure-communication variants with their own checks, and experiments on photonic qubits and qudits, nuclear magnetic resonance and atomic systems. Questions such as how much a noisy, mixed pair still delivers, or how to build a complete Bell analyser on a given platform, lie outside the 1992 letter, which assumed a perfect pair and a perfect measurement.",
      ],
    },
  ],
  refs: [
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states (C. H. Bennett, S. J. Wiesner), abstract page", url: "https://link.aps.org/abstract/PRL/v69/p2881", publisher: "American Physical Society, Physical Review Letters 69, 2881 (1992)", note: "Opened 29 December 2026. Checked the received date of 16 June 1992, the DOI 10.1103/PhysRevLett.69.2881 and the abstract: characterization of states reachable from an EPR pair by one-particle operations, two bits encoded reliably in one spin-½ particle, and the round-trip protocol with Alice’s joint measurement." },
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states, full text", url: "https://courses.physics.illinois.edu/phys513/sp2016/reading/week9/PhysRevLett.69.2881.pdf", publisher: "Physical Review Letters 69, 2881–2884 (1992), course copy hosted by the University of Illinois", note: "Opened 29 December 2026. Read the full text: affiliations, issue 20 of 16 November 1992, the singlet start, the ancilla derivation, the equivalence with random marginal statistics of the untreated particle, the no-ancilla conditions and five-angle parametrization, the proper-subset-not-subspace remark, the unreachable aligned state and signalling, the four orthonormal states and 180° rotations about z, x and y, Schumacher’s interpretation, the off-peak argument, the infeasibility remark, the active-adversary paragraph, the n-state generalization, the down-conversion and up-conversion proposal and the acknowledgments." },
    { title: "Dense coding in experimental quantum communication (K. Mattle, H. Weinfurter, P. G. Kwiat, A. Zeilinger)", url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week9/Dense_coding_Zeilinger1996.pdf", publisher: "Physical Review Letters 76, issue 25 (1996), course copy hosted by the University of Illinois", note: "Opened 29 December 2026. Read the full text: received 22 November 1995, the 351 nm pump and 702 nm type-II BBO source, half- and quarter-wave plate encodings, the beam-splitter analyser distinguishing three of four Bell states, reliabilities of 95% and 93%, signal-to-noise ratios 14.8, 13.0 and 8.5, the 1.58-bit ideal and the 1.13-bit footnote, and codes 75, 77 and 179 sent as 15 trits." },
    { title: "Quantum dense coding with atomic qubits (T. Schaetz, M. D. Barrett, D. Leibfried, J. Chiaverini, J. Britton, W. M. Itano, J. D. Jost, C. Langer, D. J. Wineland)", url: "https://tf.nist.gov/general/pdf/1956.pdf", publisher: "NIST; Physical Review Letters 93, 040505 (2004)", note: "Opened 29 December 2026. Read the full text: two ⁹Be⁺ ions, Raman single-qubit rotations and a geometric phase gate, no post-selection, success probabilities 0.84, 0.84, 0.84 and 0.87, average fidelity 0.85(1), capacity 1.16(1) against an ideal 2, the comparison with the 1.13-bit photonic result, and the single-location limitation." },
    { title: "Beating the channel capacity limit for linear photonic superdense coding (J. T. Barreiro, T.-C. Wei, P. G. Kwiat)", url: "https://www.arxiv.org/abs/1009.5128", publisher: "arXiv:1009.5128 (Nature Physics 4, 282, 2008)", note: "Opened 29 December 2026. Abstract page: checked authors, the journal reference and the log₂3 ≈ 1.585 linear-optics limit. Also opened the full text at arxiv.org/pdf/1009.5128: checked the measured 1.630(6) bits, average success 94.8(2)%, priors of 0.26 and 0.24, the four spin encodings, the spin-orbit Bell analysis, and the 50% bound for probabilistic analysers attributed to Calsamiglia and Lütkenhaus." },
    { title: "Beating the channel capacity limit for superdense coding with entangled ququarts (X.-M. Hu, Y. Guo, B.-H. Liu, Y.-F. Huang, C.-F. Li, G.-C. Guo)", url: "https://www.arxiv.org/pdf/1807.10452", publisher: "arXiv:1807.10452 (2018)", note: "Opened 29 December 2026. Read the full text: USTC affiliation, the statement that a complete four-dimensional Bell measurement is impossible with linear optics, the seven classes and five chosen states, the ideal of 2.32 bits, the measured 2.09 ± 0.01 bits and the entangled-state fidelity of 0.980 ± 0.001." },
    { title: "Entanglement-assisted classical capacity of noisy quantum channels (C. H. Bennett, P. W. Shor, J. A. Smolin, A. V. Thapliyal)", url: "https://www.arxiv.org/pdf/quant-ph/9904023", publisher: "arXiv:quant-ph/9904023 (DOI 10.1103/PhysRevLett.83.3081, 1999)", note: "Opened 29 December 2026. Abstract page: checked authors, submission in April 1999, the DOI and the exact depolarizing and erasure results. Full text: the depolarizing channel definition, the formulas for C₁ and C_E, the x = 2/3 example of about 0.2075 against 0.0817 bits, the ratio approaching d + 1, the erasure result C_E = 2(1 − x)log d, and the superdense-coding lower bound and teleportation upper bound." },
    { title: "Advances in quantum dense coding (Y. Guo, B.-H. Liu, C.-F. Li, G.-C. Guo)", url: "https://www.arxiv.org/abs/1904.12252", publisher: "arXiv:1904.12252 (Advanced Quantum Technologies 2, 1900011, 2019)", note: "Opened 29 December 2026. Abstract page: checked authors, the journal reference and DOI 10.1002/qute.201900011, and the scope of the review: theory from discrete to continuous variables and networks, variants, secure communication, and experiments on photonic qubits and qudits, optical modes, nuclear magnetic resonance and atoms." },
    { title: "Brief history of quantum cryptography: a personal perspective (G. Brassard)", url: "https://arxiv.org/pdf/quant-ph/0604072", publisher: "arXiv:quant-ph/0604072 (2005, revised 2006)", note: "Opened 29 December 2026. Read the text for Stephen Wiesner: Conjugate Coding written around 1970, its rejection by IEEE Transactions on Information Theory, its publication in SIGACT News in 1983, and Wiesner telling Bennett about quantum banknotes and multiplexing. The essay does not discuss dense coding." },
    { title: "Basics of quantum information: Superdense coding", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding.md", publisher: "IBM Quantum Learning", note: "Opened 29 December 2026. Checked the stated consequence of Holevo’s theorem that without shared entanglement one qubit cannot carry more than one classical bit, the CNOT-and-Hadamard decoding convention, and the remark that the trade hardly seems worth it while qubits are harder to send than bits." },
  ],
};
