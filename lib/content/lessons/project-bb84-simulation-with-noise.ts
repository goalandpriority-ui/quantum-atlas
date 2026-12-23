import type { Lesson } from "../lessonTypes";
import { p, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const projectBb84SimulationWithNoiseLesson: Lesson = {
  slug: "project-bb84-simulation-with-noise",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Project: A BB84 Simulation with Noise",
  seoTitle: "BB84 Simulation Project: 10,000 Seeded Rounds in NumPy and Qiskit Aer, Sifting, QBER Sampling, Depolarising Channel, Intercept-Resend Eve at 25%, Error Correction and Privacy Amplification, the 11% Threshold, Fibre Loss, Dark Counts and Decoy-State Key Rates",
  description:
    "A complete BB84 quantum key distribution project: 10,000 seeded rounds simulated in NumPy and again on Qiskit Aer with a depolarising channel, sifting and a public QBER sample with its statistical error, an intercept-resend eavesdropper who pushes the error rate to 25%, block-parity error correction and Toeplitz-hash privacy amplification run on the simulated key, the Shor–Preskill fraction 1 − 2h(Q) and its 11% threshold computed, fibre loss from Corning’s data sheet, detector efficiency and dark counts, a decoy-state key rate that reproduces Ma, Qi, Zhao and Lo’s 142 km limit, and a comparison with the 421 km experiment of Boaron and colleagues. Every listing was run.",
  intro: [
    "BB84 is usually taught as a four-line recipe: Alice sends random bits in random bases, Bob measures in random bases, they keep the rounds where the bases agree, and an eavesdropper shows up as errors. A recipe like that hides every number an engineer has to choose: how many rounds to sacrifice for testing, how much error correction leaks, how much key privacy amplification has to burn, and how all of this collapses once photons start disappearing in a fibre.",
    "This project puts numbers on each of those stages. It simulates 10,000 rounds with a fixed seed, first as classical bookkeeping of the measurement rules in NumPy and then as real one-qubit circuits on Qiskit Aer with a depolarising channel inserted between Alice and Bob. It adds an intercept-resend eavesdropper, runs an actual error-correction pass and a hash on the simulated key, then builds a loss model with fibre attenuation, detector efficiency and dark counts, and ends with a key-rate-against-distance table for single photons, weak laser pulses and decoy states.",
    "The Quantum Cryptography lesson introduces BB84 and the one-time pad, and the Quantum Networking Fundamentals lesson covers photon loss and repeaters. This page does not repeat their examples; it runs the protocol, checks every number, and says plainly how far a simulation is from a security proof or a real link.",
  ],
  youWillLearn: [
    "How to simulate BB84 for 10,000 rounds with seeded random streams, and why about half the rounds survive sifting.",
    "How to estimate the quantum bit error rate (QBER) from a public sample, and how large the sampling error is for a few hundred test bits.",
    "How a depolarising channel with parameter λ produces a QBER of λ/2, checked on Qiskit Aer.",
    "Why a full intercept-resend attack gives a QBER of 25%, and how a partial attack trades information for errors.",
    "How error correction leaks about f·h(Q) bits per key bit, how privacy amplification removes Eve’s information, and why the Shor–Preskill fraction 1 − 2h(Q) reaches zero at 11.0%.",
    "How loss, dark counts and decoy states shape key rate against distance, reproduced against a published 142 km limit and compared with a 421 km experiment.",
  ],
  prerequisites: [
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "measurement-in-other-bases", title: "Measurement in Other Bases" },
  ],
  next: [
    { slug: "post-quantum-cryptography-nist-standards", title: "Post-Quantum Cryptography: What Shor Breaks, What Survives, and the NIST Standards (ML-KEM, ML-DSA, SLH-DSA)" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every probability, entropy, error rate, leak count, key length, transmission, click count and key rate was checked by direct computation in NumPy 2.5.3, and every code listing was run on 22 December 2026 with Python 3, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4, with the seeds stated beside each listing. The circuit widget is a QuantumAtlas simulation. Detector and fibre values marked as illustrations were chosen for this page; values attributed to a paper or a data sheet are the authors’ or the manufacturer’s reported figures at the date of the source. Each reference below was opened on 22 December 2026, and its note says what was checked there.",
  sections: [
    {
      id: "plan",
      heading: "The plan, and what counts as success",
      blocks: [
        p("The project is a pipeline with seven stages. Each stage produces a number that can be checked against a formula, so a bug shows up as a mismatch rather than as a vague feeling that the output looks wrong."),
        ol(
          "Draw Alice’s bits and bases and Bob’s bases for N = 10,000 rounds.",
          "Send each state through a channel: ideal, depolarising, or Eve.",
          "Measure, then sift: keep rounds where the bases agree.",
          "Estimate the QBER on a public sample.",
          "Correct errors with public parities, counting every bit revealed.",
          "Hash the corrected key to remove Eve’s information.",
          "Add loss and dark counts and compute key rate against distance.",
        ),
        table(
          ["Quantity", "Value used", "Where it comes from"],
          [
            ["Rounds N", "10,000", "Chosen for this project"],
            ["Seed", "2026 (users, channel and sample streams spawned from it)", "Chosen; fixes every count below"],
            ["Test fraction", "10% of the sifted key", "Chosen; a common illustrative value"],
            ["Depolarising parameter λ", "0.06 and 0.20", "Illustrations"],
            ["Eve’s interception fraction", "100% and 40%", "Illustrations"],
            ["Fibre attenuation α", "0.21 dB/km (model), 0.16–0.17 dB/km (record fibre)", "Ma, Qi, Zhao and Lo, Table 1; Corning data sheet; Boaron et al."],
            ["Detector and error values", "η_Bob = 0.045, Y₀ = 1.7 × 10⁻⁶, e_det = 3.3%, f = 1.22", "Ma, Qi, Zhao and Lo, for the GYS experiment"],
          ],
          "Inputs of the project. Everything marked as an illustration can be changed without breaking the code."
        ),
        p("Success means five checks pass: a sifted fraction near one half, a depolarising QBER of λ/2, a full intercept-resend QBER near 25%, a secret fraction that vanishes at Q = 11.0%, and a decoy-state model that reaches the 142 km limit Ma, Qi, Zhao and Lo report for the GYS parameters. All five pass below."),
        callout("What this simulation is and is not", "Stages 1 to 4 are exact bookkeeping of the measurement rules: a matching-basis measurement returns the encoded bit, a mismatched one a fair coin. That reproduces every error rate here, but it is not a security proof, which the Shor–Preskill argument supplies, and a real system also needs an authenticated classical channel."),
      ],
    },
    {
      id: "one-round",
      heading: "One round as a circuit",
      blocks: [
        p("Each round is one qubit. In the Z basis Alice sends |0⟩ or |1⟩ for bit b = 0 or 1; in the X basis she sends |+⟩ = (|0⟩ + |1⟩)/√2 or |−⟩ = (|0⟩ − |1⟩)/√2. As a circuit: X if b = 1, then H if she chose X. Bob applies H before a Z measurement if he chose X, since H maps |+⟩ to |0⟩ and |−⟩ to |1⟩."),
        math([
          "Alice:  |ψ⟩ = H^a X^b |0⟩,   a = 0 for Z, a = 1 for X",
          "Bob:    outcome of measuring H^c |ψ⟩ in Z,   c = 0 for Z, c = 1 for X",
          "c = a:  H^a H^a X^b |0⟩ = |b⟩            → Bob reads b with probability 1",
          "c ≠ a:  ⟨0|H|b⟩ = ±1/√2                    → Bob reads 0 or 1 with probability 1/2 each",
        ], "The whole quantum part of BB84 in four lines. H is its own inverse, which is why matching bases return Alice’s bit."),
        table(
          ["Alice’s bit", "Alice’s basis", "State sent", "P(Bob reads 1), Bob in Z", "P(Bob reads 1), Bob in X"],
          [
            ["0", "Z", "|0⟩", "0", "0.5"],
            ["1", "Z", "|1⟩", "1", "0.5"],
            ["0", "X", "|+⟩", "0.5", "0"],
            ["1", "X", "|−⟩", "0.5", "1"],
          ],
          "All eight kinds of round, computed in NumPy. Matching bases are deterministic; mismatched bases are fair coins. Sifting throws the coins away."
        ),
        p("The widget below runs the X-basis, b = 1 row twice at once on two separate qubits, so both of Bob’s choices can be seen in one run. Qubit q0 is Bob measuring in Z; qubit q1 is Bob measuring in X. Both start as Alice’s |−⟩ (an X then an H); q1 then gets Bob’s extra H. The two qubits never interact, so the joint distribution is just the product of the two single-qubit rows."),
        circuit({
          title: "One BB84 round: Alice sends |−⟩, Bob measures in Z (q0) and in X (q1)",
          n: 2,
          cols: [[g.X(0), g.X(1)], [g.H(0), g.H(1)], [g.H(1)]],
          shots: 1024,
          predict: "Alice’s state |−⟩ is the X-basis encoding of bit 1. Bob in the X basis (q1) should read 1 every time. Bob in the Z basis (q0) should read a fair coin. Results show q0 as the rightmost bit, so expect only 10 and 11, each with probability exactly 0.5, and never 00 or 01.",
          explain: "The exact probabilities, from a NumPy state-vector calculation in Qiskit bit order, are P(10) = 0.5, P(11) = 0.5 and P(00) = P(01) = 0. The left digit (q1, X basis) is always 1: matching bases recover Alice’s bit. The right digit (q0, Z basis) is random: that round would be discarded at sifting. The widget is noiseless; the noisy channel is added in the NumPy and Aer code below. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "numpy-sim",
      heading: "The full protocol in NumPy: 10,000 seeded rounds",
      blocks: [
        p("The NumPy version keeps, for each round, the bit and the basis of the state currently in flight. A channel or an eavesdropper edits those two arrays; Bob’s measurement then applies the rule from the table above. One seed spawns three independent random streams, one for the users’ choices, one for the channel and Eve, and one for picking the test sample. That way all four scenarios share the same Alice and Bob choices and the same test positions, and differences between their outputs come only from the channel."),
        math([
          "import numpy as np",
          "",
          "def bb84(n, seed, dep=0.0, eve=0.0, sample_frac=0.1):",
          "    rng, ch, smp = np.random.default_rng(seed).spawn(3)  # users, channel, sample",
          "    a_bit = rng.integers(0, 2, n)          # raw bits of Alice",
          "    a_bas = rng.integers(0, 2, n)          # 0 = Z basis, 1 = X basis",
          "    b_bas = rng.integers(0, 2, n)          # basis choices of Bob",
          "    bit, bas = a_bit.copy(), a_bas.copy()  # what travels: (bit, basis) of the state",
          "    tap = ch.random(n) < eve              # rounds Eve intercepts",
          "    e_bas = ch.integers(0, 2, n)",
          "    wrong = tap & (e_bas != bas)           # Eve measures in the wrong basis",
          "    bit[wrong] = ch.integers(0, 2, wrong.sum())",
          "    bas[tap] = e_bas[tap]                  # she resends in her own basis",
          "    flip = ch.random(n) < dep / 2         # depolarising: error prob λ/2 in any basis",
          "    b_bit = np.where(b_bas == bas, bit, ch.integers(0, 2, n)) ^ flip",
          "    keep = a_bas == b_bas                  # sifting: public basis comparison",
          "    ka, kb = a_bit[keep], b_bit[keep]",
          "    test = smp.random(keep.sum()) < sample_frac",
          "    q_est = np.mean(ka[test] != kb[test])  # QBER estimated on the public sample",
          "    q_true = np.mean(ka[~test] != kb[~test])",
          "    return keep.sum(), test.sum(), q_est, q_true, ka[~test], kb[~test]",
          "",
          "for label, kw in [(\"ideal\", {}), (\"depol 0.06\", {\"dep\": 0.06}),",
          "                  (\"Eve all\", {\"eve\": 1.0}), (\"Eve 40%\", {\"eve\": 0.4})]:",
          "    s, t, qe, qt, ka, kb = bb84(10_000, seed=2026, **kw)",
          "    if label == \"depol 0.06\": np.savez(\"keys_dep006.npz\", a=ka, b=kb)",
          "    print(f\"{label:11s} sifted {s}  tested {t}  QBER est {qe:.4f}  rest {qt:.4f}\")"
        ], "bb84_numpy.py. Run on 22 December 2026 with NumPy 2.5.3, seed 2026; Generator.spawn gives the three independent streams."),
        p("Three lines carry the physics. The depolarising channel flips the delivered bit with probability λ/2 in whatever basis Bob uses; the Qiskit section below shows where the factor of one half comes from. Eve’s wrong-basis measurement replaces the bit with a fresh coin and she resends in her own basis, so the state Bob receives is now encoded in Eve’s basis. And Bob’s measurement returns the in-flight bit if his basis matches the in-flight basis, otherwise a coin."),
        math([
          "ideal       sifted 4915  tested 485  QBER est 0.0000  rest 0.0000",
          "depol 0.06  sifted 4915  tested 485  QBER est 0.0433  rest 0.0305",
          "Eve all     sifted 4915  tested 485  QBER est 0.2763  rest 0.2582",
          "Eve 40%     sifted 4915  tested 485  QBER est 0.0887  rest 0.0984",
        ], "Output of bb84_numpy.py as run. “est” is the QBER on the 485 public test bits; “rest” is the true error rate in the 4,430 bits kept for the key, which Alice and Bob never see directly."),
        example(
          "Is 4,915 sifted rounds out of 10,000 reasonable?",
          "Each round survives sifting when two independent fair bases agree, with probability 1/2. The number kept is binomial with mean 10,000 × 0.5 = 5,000 and standard deviation √(10,000 × 0.5 × 0.5) = 50.",
          "4,915 is −1.7 standard deviations; the exact binomial probability of 4,915 or fewer is 0.046. That passes. A count like 4,500 would point to a bug, such as a biased basis generator.",
          "The cost of sifting is the factor of two. Lo, Ma and Chen write this cost as a factor q in the key rate, with q = 1/2 for standard BB84 and q close to 1 for an efficient version of the protocol; the models on this page keep q = 1/2."
        ),
        p("The ideal row is the first sanity check: every kept bit agrees. Any error there would mean a coding bug."),
      ],
    },
    {
      id: "qber-sample",
      heading: "Estimating the error rate from a public sample",
      blocks: [
        p("Alice and Bob cannot compare their whole keys, because then nothing would be secret. They compare a random subset in public, here about 10% of the sifted bits, discard it, and treat the error rate in that subset as an estimate of the error rate in the rest. The estimate is a binomial proportion, so its standard deviation for n test bits and true error rate Q is √(Q(1 − Q)/n)."),
        table(
          ["True QBER Q", "Test bits n", "Standard deviation of the estimate", "Estimate seen in the run"],
          [
            ["0.0305 (depolarising, λ = 0.06)", "485", "0.0078", "0.0433 (+1.6 σ)"],
            ["0.10 (Eve on 40%)", "485", "0.0136", "0.0887 (−0.8 σ)"],
            ["0.25 (Eve on every round)", "485", "0.0197", "0.2763 (+1.3 σ)"],
          ],
          "Sampling error of the public QBER estimate. σ values computed from √(Q(1 − Q)/n); deviations measured from the expected rate."
        ),
        example(
          "How unlucky was the depolarising sample?",
          "In the 4,430 kept bits there are 135 errors, a true rate of 135/4430 = 0.0305, close to the expected λ/2 = 0.03.",
          "The 485 test bits contained 21 errors, an estimate of 21/485 = 0.0433. Under a binomial model with Q = 0.0305, the exact probability of 21 or more errors in 485 bits is 0.045.",
          "So this seed produced a sample about one-in-twenty pessimistic. That happens, and it matters: privacy amplification is sized from the estimate, so a high estimate costs key, while a low estimate is a security risk.",
          "Finite-key analyses therefore use an upper confidence bound on the error rate of the unseen bits, which for 485 test bits is wide; small blocks give little or no key."
        ),
        p("Doubling the test fraction shrinks the standard deviation by √2 but spends twice the bits. In the asymptotic analysis used later the test fraction is negligible; real systems with blocks of 10⁵ to 10⁷ bits sit in between."),
      ],
    },
    {
      id: "qiskit-version",
      heading: "The same protocol on Qiskit Aer, with a depolarising channel",
      blocks: [
        p("The NumPy code encodes the measurement rules by hand. A useful cross-check is to let a circuit simulator apply them. The Aer version builds one tiny circuit for each of the eight kinds of round (Alice’s bit, Alice’s basis, Bob’s basis), inserts a depolarising error between Alice’s gates and Bob’s, and samples each circuit exactly as many times as that kind of round occurs, with memory=True so every shot can be assigned back to a round."),
        math([
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "from qiskit_aer.noise import depolarizing_error",
          "",
          "def round_circuit(bit, a_bas, b_bas, lam):",
          "    qc = QuantumCircuit(1, 1)",
          "    if bit: qc.x(0)                      # Alice encodes the bit ...",
          "    if a_bas: qc.h(0)                    # ... in Z (0) or X (1)",
          "    if lam: qc.append(depolarizing_error(lam, 1), [0])   # the channel",
          "    if b_bas: qc.h(0)                    # Bob rotates X into Z if he chose X",
          "    qc.measure(0, 0)",
          "    return qc",
          "",
          "def run(n=10_000, seed=2026, lam=0.0):",
          "    rng = np.random.default_rng(seed)",
          "    a_bit, a_bas, b_bas = (rng.integers(0, 2, n) for _ in range(3))",
          "    b_bit = np.empty(n, dtype=int)",
          "    sim = AerSimulator(seed_simulator=seed)",
          "    for combo in np.ndindex(2, 2, 2):    # 8 kinds of round",
          "        idx = np.flatnonzero((a_bit == combo[0]) & (a_bas == combo[1]) & (b_bas == combo[2]))",
          "        res = sim.run(round_circuit(*combo, lam), shots=len(idx), memory=True).result()",
          "        b_bit[idx] = [int(m) for m in res.get_memory()]",
          "    keep = a_bas == b_bas",
          "    return keep.sum(), np.mean(a_bit[keep] != b_bit[keep]), np.mean(a_bit[~keep] != b_bit[~keep])",
          "",
          "for lam in (0.0, 0.06, 0.20):",
          "    s, q, q_disc = run(lam=lam)",
          "    print(f\"lambda {lam:.2f}: sifted {s}, QBER {q:.4f}, mismatch in discarded rounds {q_disc:.4f}\")"
        ], "bb84_qiskit.py. Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, NumPy seed 2026 and seed_simulator=2026."),
        math([
          "lambda 0.00: sifted 4932, QBER 0.0000, mismatch in discarded rounds 0.4994",
          "lambda 0.06: sifted 4932, QBER 0.0292, mismatch in discarded rounds 0.4994",
          "lambda 0.20: sifted 4932, QBER 0.0989, mismatch in discarded rounds 0.4994",
        ], "Output of bb84_qiskit.py as run. This script draws its bases from a single stream, so its sifted count (4,932) differs from the NumPy run (4,915)."),
        p("The Qiskit Aer documentation for depolarizing_error, at version 0.18.4, defines the channel as E(ρ) = (1 − λ)ρ + λ Tr[ρ] I/2ⁿ, with λ = 0 the identity and λ = 1 the completely depolarising channel. For one qubit prepared in a basis state of whichever basis Bob measures, the wrong outcome has probability zero in ρ and probability 1/2 in I/2, so"),
        math([
          "QBER = (1 − λ) × 0 + λ × 1/2 = λ/2",
          "λ = 0.06 → 0.030 (Aer: 0.0292 on 4,932 bits)",
          "λ = 0.20 → 0.100 (Aer: 0.0989)",
          "Q = 11% is reached at λ = 0.22",
        ], "Depolarising noise and the QBER. The same factor 1/2 is the dep/2 in the NumPy listing."),
        p("The discarded rounds stay at 0.4994 for every λ: a mismatched measurement is already a fair coin, and with a fixed seed the same coins come out. The depolarising channel also treats Z and X alike, which matters because Shor and Preskill’s condition is stated for both the bit and the phase error rates."),
      ],
    },
    {
      id: "eve",
      heading: "Intercept-resend Eve: why 25%, and what a partial attack buys",
      blocks: [
        p("The simplest attack is to measure every photon in a randomly chosen basis and send Bob a fresh photon prepared in the result. Consider a round that survives sifting, so Alice and Bob used the same basis. With probability 1/2 Eve guessed that basis too; she learns the bit exactly and resends an identical state, so Bob sees no error. With probability 1/2 she guessed wrong; her result is a coin, she resends in the wrong basis, and Bob, measuring in Alice’s basis, gets a second coin, which is wrong half the time."),
        math([
          "QBER = P(Eve wrong basis) × P(Bob wrong | Eve wrong) = 1/2 × 1/2 = 1/4",
          "Eve on a fraction t of rounds:  QBER = t/4,  bits Eve knows exactly = t/2 per sifted bit",
          "so for this attack: Eve’s known fraction = 2 × QBER",
        ], "Intercept-resend in two lines. Scarani and colleagues state the same result: full information on half the raw key at the price of an error rate of 0.25."),
        table(
          ["Eve intercepts", "Expected QBER", "Simulated QBER, kept bits", "Simulated estimate, 485 test bits", "Bits Eve knows exactly per sifted bit"],
          [
            ["100%", "0.25", "0.2582", "0.2763", "0.50"],
            ["40%", "0.10", "0.0984", "0.0887", "0.20"],
            ["44%", "0.11", "—", "—", "0.22"],
          ],
          "Intercept-resend in the NumPy run (seed 2026). The 44% row is the interception fraction that reaches the 11% threshold, computed from t/4."
        ),
        p("The full attack is caught at once. The partial one is subtler: Alice and Bob cannot tell Eve’s errors from channel noise, so the protocol must assume every observed error might be hers."),
        example(
          "Is the privacy cost overkill for this Eve?",
          "At an observed QBER of 0.10, intercept-resend Eve knows 0.20 bits per sifted bit.",
          "The asymptotic analysis used in the next section removes h(0.10) = 0.469 bits per bit by privacy amplification, more than twice what this Eve has.",
          "The margin is not waste: intercept-resend is a poor attack, and the Shor–Preskill bound is sized for every attack quantum mechanics allows."
        ),
      ],
    },
    {
      id: "key-fraction",
      heading: "From QBER to secret key: error correction, privacy amplification and the 11% threshold",
      blocks: [
        p("After sifting and testing, Alice and Bob hold n bits that agree except for a fraction Q, and Eve may know something about them. Two classical steps turn this into a key. Error correction makes Bob’s string equal to Alice’s by public discussion; Shannon’s bound says it must reveal at least h(Q) bits per key bit, where h is the binary entropy, and a practical code reveals f·h(Q) with f > 1. Privacy amplification then hashes the corrected string to a shorter one about which Eve knows essentially nothing."),
        math([
          "h(Q) = −Q log₂ Q − (1 − Q) log₂(1 − Q)",
          "r = 1 − h(Q_bit) − h(Q_phase)       (secret bits per sifted, tested bit)",
          "symmetric channel, Q_bit = Q_phase = Q:   r = 1 − 2h(Q)",
          "with a real code:                       r = 1 − f·h(Q) − h(Q)",
        ], "The secret fraction. One entropy pays for error correction, the other for privacy amplification."),
        p("Shor and Preskill proved BB84 secure by showing that the security of an entanglement-purification protocol built from CSS codes implies the security of BB84, with the CSS structure removing any need for quantum computation by the users. In the full text they note that random CSS codes encode [1 − 2H(δ)]n qubits and that the scheme works as long as the measured bit and phase error rates are below 11%, the point where the rate 1 − 2H(δ) hits zero. Scarani and colleagues write the general one-way fraction as r = I(A:B) − min(I_EA, I_EB) and suggest adding 10–20% to the error-correction cost in estimates."),
        table(
          ["Q", "h(Q)", "1 − 2h(Q)", "1 − 2.22h(Q) (f = 1.22)"],
          [
            ["1%", "0.0808", "0.838", "0.821"],
            ["2%", "0.1414", "0.717", "0.686"],
            ["3%", "0.1944", "0.611", "0.569"],
            ["5%", "0.2864", "0.427", "0.364"],
            ["8%", "0.4022", "0.196", "0.107"],
            ["10%", "0.4690", "0.062", "negative: no key"],
            ["11%", "0.4999", "0.0002", "negative: no key"],
          ],
          "Secret fraction against QBER, computed in NumPy. Solving 1 − 2h(Q) = 0 gives Q = 0.11003; with f = 1.1 the threshold falls to 0.1023 and with f = 1.22 to 0.0942."
        ),
        diagram("qkd-rate", "The curve 1 − 2h(Q) for Q from 0 to 12%, with marked points at 2% (0.72), 5% (0.43) and 11% (0.00), where the asymptotic BB84 key vanishes."),
        example(
          "What the formula promises for the simulated key",
          "The depolarising run kept 4,430 bits with a true error rate of 0.0305, where 1 − 2h(Q) = 0.606. A perfect code and a perfect estimate would leave 4,430 × 0.606 = 2,687 secret bits.",
          "Alice and Bob only know the sample estimate 0.0433, where 1 − 2h = 0.486. Sizing both steps from it leaves 4,430 × 0.486 = 2,151 bits.",
          "The 536-bit difference is the price of the pessimistic sample found earlier, before any inefficiency in the code is counted."
        ),
      ],
    },
    {
      id: "ec-pa",
      heading: "Running error correction and privacy amplification on the simulated key",
      blocks: [
        p("The listing below takes the 4,430 kept bits from the depolarising run and does both steps for real. Error correction is a simple multi-pass parity scheme in the spirit of Cascade, without its backtracking: shuffle the bits with a public permutation, cut them into blocks, compare block parities, and in every block whose parities differ, bisect with further parity checks until the single wrong bit is found and flipped. Each parity announced in public is one bit leaked to Eve. The first block size, 0.73/Q, is a rule of thumb that puts fewer than one error in a block on average."),
        math([
          "import numpy as np",
          "d = np.load(\"keys_dep006.npz\"); a, b = d[\"a\"].copy(), d[\"b\"].copy()",
          "n, rng = len(a), np.random.default_rng(7)",
          "h = lambda q: -q*np.log2(q) - (1-q)*np.log2(1-q)",
          "q_est, leak = 0.0433, 0                      # Alice and Bob only know the sample estimate",
          "k = int(0.73 / q_est)                         # first block size, a common rule of thumb",
          "for p in range(4):                            # four passes, block size doubling",
          "    perm = rng.permutation(n)                 # public random shuffle",
          "    for s in range(0, n, k):",
          "        blk = perm[s:s+k]; leak += 1          # announce one parity per block",
          "        while len(blk) > 1 and a[blk].sum() % 2 != b[blk].sum() % 2:",
          "            half = blk[: len(blk)//2]; leak += 1   # bisect: one more parity",
          "            blk = half if a[half].sum() % 2 != b[half].sum() % 2 else blk[len(blk)//2:]",
          "        if len(blk) == 1 and a[blk] != b[blk]: b[blk] ^= 1   # error found and fixed",
          "    print(f\"pass {p+1}: block {k:4d}, parities so far {leak}, errors left {(a != b).sum()}\")",
          "    k *= 2",
          "print(f\"n = {n}, leaked {leak} bits = {leak/n:.4f} per bit; n*h(Q) at true Q: {n*h(np.mean(d['a'] != d['b'])):.0f}\")",
          "m = int(n - leak - n*h(q_est)) - 64           # privacy amplification output length (64 bits margin)",
          "T = rng.integers(0, 2, n + m - 1)             # random Toeplitz matrix, given by its first row and column",
          "idx = np.arange(m)[:, None] - np.arange(n)[None, :] + n - 1",
          "key_a, key_b = (T[idx] @ a) % 2, (T[idx] @ b) % 2",
          "print(f\"final key length {m}, keys equal: {np.array_equal(key_a, key_b)}\")"
        ], "ec_pa.py. Run on 22 December 2026 with NumPy 2.5.3, seed 7 for the public permutations and the hash matrix."),
        math([
          "pass 1: block   16, parities so far 625, errors left 48",
          "pass 2: block   32, parities so far 974, errors left 6",
          "pass 3: block   64, parities so far 1068, errors left 2",
          "pass 4: block  128, parities so far 1117, errors left 0",
          "n = 4430, leaked 1117 bits = 0.2521 per bit; n*h(Q) at true Q: 872",
          "final key length 2109, keys equal: True",
        ], "Output of ec_pa.py as run."),
        p("The first pass fixes 87 of the 135 errors; blocks with an even number of errors stay silent, so later passes reshuffle. The total leak of 1,117 bits is 1.28 times the Shannon minimum of 872: an efficiency f ≈ 1.28, a little worse than the f = 1.22 used below. Alice and Bob cannot see “errors left 0”; in practice they compare a short hash, and the 64-bit margin stands in for it."),
        p("Privacy amplification multiplies the string by a random m × n binary Toeplitz matrix (constant diagonals, so n + m − 1 public random bits describe it). The length subtracts the leak and n·h(Q) at the estimate Q = 0.0433: 4,430 − 1,117 − 1,139 − 64 = 2,109 bits, identical for both parties, 21% of the rounds sent."),
        callout("Where this falls short of a proof", "The length rule is the asymptotic one applied to a short block with a fixed margin. It shows the bit accounting correctly but does not certify 2,109 secret bits; a finite-key analysis would give fewer, possibly none."),
      ],
    },
    {
      id: "loss",
      heading: "Adding fibre loss, detector efficiency and dark counts",
      blocks: [
        p("In fibre most photons never arrive: a length L with attenuation α dB/km transmits t = 10^(−αL/10). Corning’s February 2025 product sheet for SMF-28 ULL fibre lists a maximum attenuation of 0.16–0.17 dB/km at 1550 nm, Scarani and colleagues use α ≃ 0.2 dB/km at 1550 nm in their review, and Ma, Qi, Zhao and Lo list 0.21 dB/km for the GYS experiment they model. The model below uses 0.21 dB/km so that its output can be compared with theirs."),
        math([
          "η = 10^(−αL/10) × η_Bob                  (photon arrives and is detected)",
          "P(click) ≈ η + Y₀                         (Y₀ = dark-count probability per pulse)",
          "QBER = (e_det × η + Y₀/2) / (η + Y₀)      (misalignment errors plus coin-flip dark counts)",
        ], "The loss model, in the form Ma, Qi, Zhao and Lo use: background clicks are wrong half the time (their e₀ = 1/2), signal clicks with probability e_det."),
        p("The detector numbers are the ones Ma, Qi, Zhao and Lo list for GYS: η_Bob = 0.045 (13.5 dB of loss inside Bob’s apparatus), Y₀ = 1.7 × 10⁻⁶ per pulse and e_det = 3.3%. Scarani and colleagues tabulate InGaAs detectors at about 10% efficiency and 10⁻⁵ dark counts per gate. The source is an ideal one-photon source for now."),
        math([
          "import numpy as np",
          "alpha, eta_b, e_d, Y0 = 0.21, 0.045, 0.033, 1.7e-6   # GYS-type values; one-photon source assumed",
          "",
          "def run(n, L, seed=11):",
          "    rng = np.random.default_rng(seed)",
          "    eta = 10**(-alpha*L/10) * eta_b",
          "    a_bit, a_bas, b_bas = (rng.integers(0, 2, n, dtype=np.int8) for _ in range(3))",
          "    photon = rng.random(n) < eta                       # photon survives fibre and is detected",
          "    dark = rng.random((n, 2)) < Y0/2                   # dark count in detector 0 or 1",
          "    click = photon | dark.any(axis=1)",
          "    right = np.where(a_bas == b_bas, a_bit, rng.integers(0, 2, n, dtype=np.int8))",
          "    bit = right ^ (rng.random(n) < e_d)                # optical misalignment flips some bits",
          "    noise_only = ~photon | (dark[:, 0] & dark[:, 1])   # dark-only click (or double click): random bit",
          "    bit = np.where(noise_only, rng.integers(0, 2, n, dtype=np.int8), bit)",
          "    keep = click & (a_bas == b_bas)",
          "    return click.sum(), keep.sum(), np.mean(a_bit[keep] != bit[keep]) if keep.any() else float(\"nan\")",
          "",
          "c, s, q = run(10_000, 50); print(f\"N = 10,000 at 50 km: clicks {c}, sifted {s}, QBER {q:.4f}\")",
          "for L in (0, 50, 100, 150, 175):",
          "    c, s, q = run(10_000_000, L)",
          "    print(f\"N = 1e7, {L:3d} km: clicks {c:7d}, sifted {s:7d}, QBER {q:.4f}\")"
        ], "lossy_mc.py. Run on 22 December 2026 with NumPy 2.5.3, seed 11. A double click or a dark-only click is given a random bit."),
        math([
          "N = 10,000 at 50 km: clicks 40, sifted 18, QBER 0.0000",
          "N = 1e7,   0 km: clicks  449300, sifted  224825, QBER 0.0330",
          "N = 1e7,  50 km: clicks   39685, sifted   19707, QBER 0.0321",
          "N = 1e7, 100 km: clicks    3559, sifted    1745, QBER 0.0378",
          "N = 1e7, 150 km: clicks     303, sifted     161, QBER 0.0932",
          "N = 1e7, 175 km: clicks      99, sifted      57, QBER 0.1754",
        ], "Output of lossy_mc.py as run."),
        table(
          ["Distance", "η", "Expected clicks per 10⁷ pulses", "Predicted QBER", "Simulated QBER (σ)"],
          [
            ["0 km", "0.045", "450,017", "3.30%", "3.30% (0.04%)"],
            ["50 km", "4.0 × 10⁻³", "40,123", "3.32%", "3.21% (0.13%)"],
            ["100 km", "3.6 × 10⁻⁴", "3,591", "3.52%", "3.78% (0.43%)"],
            ["150 km", "3.2 × 10⁻⁵", "336", "5.67%", "9.32% (1.8%)"],
            ["175 km", "9.5 × 10⁻⁶", "112", "10.38%", "17.54% (4.1%)"],
          ],
          "Prediction from the formulas against the Monte Carlo. σ is the sampling error of the simulated QBER for the expected number of sifted bits; the 150 km and 175 km runs sit about two standard deviations high, which is what a few hundred clicks allow."
        ),
        example(
          "Why 10,000 rounds are not enough once there is fibre",
          "At 50 km, 0.21 dB/km gives 10.5 dB, so t = 0.089, and η = 0.089 × 0.045 = 4.0 × 10⁻³.",
          "10,000 single photons therefore produce about 40 clicks; the run gave exactly 40, of which 18 survived sifting. All 18 happened to agree, which says almost nothing about the true 3.3% error rate.",
          "To estimate the QBER to ±0.5% at Q = 3.3% you need about Q(1 − Q)/0.005² = 1,276 test bits, roughly 640,000 pulses at this distance for the test sample alone. Real systems pulse at megahertz to gigahertz rates for exactly this reason."
        ),
        p("Signal clicks fall with η while dark counts stay at Y₀, so the QBER climbs once η approaches Y₀. With f = 1.22 the one-photon key vanishes when 1 − 2.22h(Q) = 0, at Q = 9.42%, which this model reaches at 171.5 km. Loss sets the rate; dark counts set the maximum distance."),
      ],
    },
    {
      id: "decoy",
      heading: "Weak laser pulses, decoy states and key rate against distance",
      blocks: [
        p("Practical BB84 sources are attenuated lasers, not single photons. The photon number in a pulse of mean μ is Poisson distributed, P(n) = e^(−μ) μⁿ/n!. Pulses with two or more photons are dangerous: Scarani and colleagues describe the photon-number-splitting attack, in which Eve measures the photon number without disturbing the encoded bit, keeps one photon of every multi-photon pulse and forwards the rest. Her copies carry the bit with no error at all."),
        table(
          ["μ", "P(0)", "P(1)", "P(n ≥ 2)", "Share of non-empty pulses with n ≥ 2"],
          [
            ["0.1", "0.905", "0.090", "0.0047", "4.9%"],
            ["0.2", "0.819", "0.164", "0.0175", "9.7%"],
            ["0.48", "0.619", "0.297", "0.0842", "22.1%"],
          ],
          "Poisson photon statistics, computed in NumPy. Brighter pulses carry more single photons but a larger share of splittable multi-photon pulses."
        ),
        p("Without more information Alice and Bob must assume every multi-photon pulse leaked, which forces μ to be tiny. In Lo, Ma and Chen’s decoy-state method Alice mixes in pulses of other intensities; Eve cannot tell decoy from signal pulses with the same photon number, so their yields match, and the gains at several intensities pin down the single-photon yield Y₁ and error e₁. Their key-rate bound, which Ma, Qi, Zhao and Lo use with q = 1/2 for standard BB84, reads"),
        math([
          "R ≥ q { −Q_μ f(E_μ) h(E_μ) + Q₁ [1 − h(e₁)] },   q = 1/2",
          "Q_μ = Y₀ + 1 − e^(−ημ),    E_μ Q_μ = Y₀/2 + e_det (1 − e^(−ημ))",
          "Y₁ = Y₀ + η,    e₁ = (Y₀/2 + e_det η) / Y₁,    Q₁ = Y₁ μ e^(−μ)",
        ], "Asymptotic decoy-state key rate per pulse with infinitely many decoy intensities, in the notation of Ma, Qi, Zhao and Lo."),
        math([
          "import numpy as np",
          "H = lambda x: 0.0 if x <= 0 or x >= 1 else -x*np.log2(x) - (1-x)*np.log2(1-x)",
          "P = dict(alpha=0.21, e_d=0.033, Y0=1.7e-6, eta_b=0.045, f=1.22)   # GYS values (Ma, Qi, Zhao, Lo, Table 1)",
          "",
          "def eta(L, p): return 10**(-p[\"alpha\"]*L/10) * p[\"eta_b\"]",
          "def decoy(L, p, mu):                           # weak pulses, infinitely many decoys",
          "    e = eta(L, p); Qm = p[\"Y0\"] + 1 - np.exp(-e*mu)",
          "    Em = (0.5*p[\"Y0\"] + p[\"e_d\"]*(1 - np.exp(-e*mu))) / Qm",
          "    Y1 = p[\"Y0\"] + e; e1 = (0.5*p[\"Y0\"] + p[\"e_d\"]*e) / Y1; Q1 = Y1*mu*np.exp(-mu)",
          "    return max(0.0, 0.5*(-Qm*p[\"f\"]*H(Em) + Q1*(1 - H(e1)))), Em",
          "mus = np.linspace(0.001, 1.2, 2400)",
          "def best(fn, L, p):",
          "    r = [fn(L, p, m)[0] for m in mus]; i = int(np.argmax(r)); return r[i], mus[i]"
        ], "Excerpt of rates.py (the parameters, the decoy rate and the search over μ). The full script, which also contains the one-photon and no-decoy models, was run on 22 December 2026 with NumPy 2.5.3; it involves no random numbers."),
        table(
          ["Distance", "One-photon source", "Weak pulses with decoys (best μ)", "Decoy rate at 2 MHz", "Weak pulses, no decoys"],
          [
            ["0 km", "1.21 × 10⁻²", "2.56 × 10⁻³ (μ = 0.49)", "5,110 bit/s", "1.53 × 10⁻⁴"],
            ["25 km", "3.59 × 10⁻³", "7.54 × 10⁻⁴ (0.48)", "1,509 bit/s", "1.03 × 10⁻⁵"],
            ["50 km", "1.07 × 10⁻³", "2.23 × 10⁻⁴ (0.48)", "445 bit/s", "0"],
            ["75 km", "3.17 × 10⁻⁴", "6.44 × 10⁻⁵ (0.48)", "129 bit/s", "0"],
            ["100 km", "9.19 × 10⁻⁵", "1.72 × 10⁻⁵ (0.48)", "34 bit/s", "0"],
            ["125 km", "2.49 × 10⁻⁵", "3.21 × 10⁻⁶ (0.46)", "6.4 bit/s", "0"],
            ["140 km", "1.03 × 10⁻⁵", "2.65 × 10⁻⁷ (0.43)", "0.53 bit/s", "0"],
            ["Key vanishes at", "171.5 km", "142.2 km", "", "40.2 km"],
          ],
          "Secret key per pulse from rates.py with the GYS parameters (α = 0.21 dB/km, η_Bob = 0.045, Y₀ = 1.7 × 10⁻⁶, e_det = 3.3%, f = 1.22). The 2 MHz column uses the repetition rate the paper gives for GYS. All rates are asymptotic."
        ),
        p("This is the check promised at the start. Ma, Qi, Zhao and Lo report that with infinitely many decoys and the GYS parameters the key survives to 142.05 km, with an optimal μ of about 0.48 for f = 1.22 and about 0.54 for f = 1. The script gives 142.2 km and μ = 0.48. A second run with f = 1 gives μ = 0.545 at 50 km and a limit of 150.1 km, so the published 142.05 km matches the f = 1.22 case; the 0.15 km gap is grid-level. Lo, Ma and Chen report that decoy states raise the maximum distance from about 30 km with the earlier method to over 140 km. My cruder no-decoy bound, which simply subtracts every multi-photon pulse from the gain, gives 40.2 km, the same order."),
        p("Where loss dominates, rates fall tenfold about every 48 km (10 dB of 0.21 dB/km fibre is 47.6 km). Decoy-state pulses give about a fifth of the one-photon rate, mostly because only μe^(−μ) = 0.30 of pulses hold exactly one photon at μ = 0.48."),
      ],
    },
    {
      id: "record",
      heading: "Comparing with a real record: 421 km of fibre",
      blocks: [
        p("Boaron and colleagues, from the University of Geneva, ID Quantique and Corning, report secret keys distributed over 421 km of fibre. Their full text describes a system clocked at 2.5 GHz running a three-state time-bin protocol (two Z-basis states and one X-basis state) with a one-decoy method, molybdenum silicide superconducting nanowire detectors at 0.8 K with 40–60% detection efficiency and a dark count rate of 0.1 Hz, and Corning SMF-28 ULL fibre at about 0.16 dB/km, 0.17 dB/km including connections."),
        table(
          ["Distance", "Total loss", "Z-basis QBER", "Block for privacy amplification", "Reported secret key rate"],
          [
            ["251.7 km", "—", "0.5%", "8.2 × 10⁶ bits", "4.9 × 10³ bit/s"],
            ["404.9 km", "—", "1.0%", "4.1 × 10⁵ bits", "6.5 bit/s"],
            ["421.1 km", "71.9 dB", "2.1%", "2.0 × 10⁵ bits", "0.25 bit/s (0.49 over the 12.7 h of transmission)"],
          ],
          "Values reported by Boaron and colleagues (their Table I and text). At 421 km they kept 25 of 39 error-correction blocks and obtained 22,124 secret bits."
        ),
        example(
          "Reading the record’s numbers",
          "71.9 dB over 421.1 km is 0.171 dB/km, consistent with the 0.17 dB/km they quote including connections.",
          "22,124 secret bits at an average 0.25 bit/s took 22,124/0.25 = 88,496 s, about 24.6 hours in total; over the 12.7 hours of actual transmission the rate is 22,124/45,720 s = 0.48 bit/s, matching their 0.49.",
          "Through 71.9 dB, the GYS-style detectors (η_Bob = 0.045, Y₀ = 1.7 × 10⁻⁶) would see η = 2.9 × 10⁻⁹, dark counts outnumbering signal about 590 to 1, and no key. The record rests on detectors with a tiny dark-count probability per pulse."
        ),
        p("To see how far an asymptotic model is from the experiment, I fed the decoy-state code illustrative values loosely shaped like their system: α = 0.17 dB/km, η_Bob = 0.5, Y₀ = 10⁻¹⁰ per pulse, e_det = 0.5% and f = 1.1, at 2.5 GHz. These are my choices for illustration, not the paper’s parameters, and the protocol modelled is standard decoy BB84, not their three-state scheme."),
        table(
          ["Distance", "Illustrative asymptotic model", "Reported by Boaron et al.", "Model ÷ reported"],
          [
            ["≈ 250 km", "1.07 × 10⁴ bit/s (at 250 km)", "4.9 × 10³ bit/s (at 251.7 km)", "2.2"],
            ["≈ 405 km", "24 bit/s (at 405 km)", "6.5 bit/s (at 404.9 km)", "3.7"],
            ["421.1 km", "12.6 bit/s", "0.25 bit/s", "50"],
          ],
          "Asymptotic decoy-state model with illustrative parameters against the published rates. The model’s key would vanish at 508 km."
        ),
        p("The paper’s table shows why the ratio grows: the privacy-amplification block shrinks from 8.2 × 10⁶ to 2.0 × 10⁵ bits, and finite-key penalties grow as blocks shrink, while the measured QBER rises to 2.1%, three times the model’s value. An asymptotic formula is a ceiling."),
        callout("What has and has not been shown", "The 421 km result is a point-to-point fibre link with a secret key rate below one bit per second at that length. Going further in fibre at useful rates needs either trusted relay nodes or quantum repeaters, which the Quantum Networking Fundamentals lesson discusses."),
        p("A historical note: the arXiv record of Bennett and Brassard’s paper says it first appeared in the proceedings of a December 1984 conference in Bangalore, India."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        p("Each answer is worked in full. All numbers were checked in NumPy."),
        check(
          ["A public sample of 1,000 sifted bits contains 30 errors. Give the QBER estimate and its standard deviation.", "Estimate 30/1,000 = 0.030. Standard deviation √(0.03 × 0.97/1,000) = 0.0054, so the true rate is probably between about 0.02 and 0.04. A finite-key analysis would size privacy amplification from the upper end of such a range."],
          ["Which depolarising parameter λ gives a QBER of 5%, and what asymptotic secret fraction remains?", "QBER = λ/2, so λ = 0.10. h(0.05) = 0.2864, so 1 − 2h = 0.427 of the sifted, tested bits remain secret."],
          ["Eve runs intercept-resend on 20% of rounds. What QBER does she cause, how much does she know, and how much does privacy amplification remove?", "QBER = 0.20/4 = 0.05. She knows exactly the bits of the rounds where she picked the right basis, 0.20/2 = 0.10 bits per sifted bit. Privacy amplification removes h(0.05) = 0.286 bits per bit, nearly three times her information, because it is sized for the best possible attack."],
          ["With an error-correction efficiency f = 1.1, at what QBER does the asymptotic BB84 key vanish?", "Solve 1 − 1.1h(Q) − h(Q) = 0, that is h(Q) = 1/2.1 = 0.476. Numerically Q = 0.1023, so 10.23%, against 11.00% for a perfect code and 9.42% for f = 1.22."],
          ["You have 100,000 sifted, tested bits at Q = 2% and a code with f = 1.2. How many bits does error correction leak, and how long is the asymptotic final key?", "h(0.02) = 0.1414. Leak = 1.2 × 0.1414 × 100,000 = 16,973 bits. Final key = 100,000 × (1 − 2.2 × 0.1414) = 68,883 bits, against 71,712 with a perfect code."],
          ["What fraction of photons survive 200 km of fibre at 0.16 dB/km and at 0.21 dB/km?", "Losses are 32 dB and 42 dB. Transmissions are 10^(−3.2) = 6.3 × 10⁻⁴ and 10^(−4.2) = 6.3 × 10⁻⁵, a factor of exactly 10 apart. A 0.05 dB/km difference becomes an order of magnitude in key rate at this length."],
          ["A link has η = 10⁻⁵, dark-count probability Y₀ = 10⁻⁶ per pulse and e_det = 1%. What is the QBER?", "QBER = (0.01 × 10⁻⁵ + 0.5 × 10⁻⁶)/(10⁻⁵ + 10⁻⁶) = (1 × 10⁻⁷ + 5 × 10⁻⁷)/(1.1 × 10⁻⁵) = 0.0545. Dark counts contribute five times as many errors as misalignment, even though they are only a tenth of the clicks."],
          ["For weak pulses with μ = 0.2, what fraction of pulses have two or more photons, and what share of non-empty pulses is that?", "P(n ≥ 2) = 1 − e^(−0.2)(1 + 0.2) = 0.0175. Non-empty pulses are 1 − e^(−0.2) = 0.181 of all pulses, so 9.7% of them carry two or more photons, all open to photon-number splitting without decoy states."],
          ["In the privacy-amplification step of ec_pa.py, n = 4,430 and m = 2,109. How many random bits describe the Toeplitz matrix, and how many would a general random m × n matrix need?", "A Toeplitz matrix is fixed by its first row and first column: n + m − 1 = 6,538 bits. A general matrix would need m × n = 9,342,870 bits, about 1,400 times more, which is why structured hash families are used."],
          ["Change the widget so that Alice sends |+⟩ instead of |−⟩. Which outcomes appear?", "Remove the two X gates. Bob in X (q1) now always reads 0 and Bob in Z (q0) reads a coin, so the outcomes are 00 and 01 (q0 on the right), each with probability 0.5."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Quantum cryptography: Public key distribution and coin tossing",
      url: "https://arxiv.org/abs/2003.06557",
      publisher: "arXiv (C. H. Bennett and G. Brassard; reprint of the 1984 Bangalore proceedings paper)",
      note: "Opened 22 December 2026. Abstract page: checked that the abstract describes key distribution over a quantum channel plus a public channel, with eavesdropping revealed by disturbance and no shared secret needed at the start; the comments field states that the paper first appeared in the Proceedings of the International Conference on Computers, Systems and Signal Processing, Bangalore, India, December 1984, pp. 175–179; journal reference Theoretical Computer Science 560 (2014) 7–11.",
    },
    {
      title: "Simple proof of security of the BB84 quantum key distribution protocol (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0003004",
      publisher: "arXiv (P. W. Shor and J. Preskill)",
      note: "Opened 22 December 2026. Full text: checked that the proof goes through an entanglement-purification protocol based on CSS codes whose security implies that of BB84, that random codes encode [1 − 2H(δ)]n qubits, and that the scheme works as long as the measured bit and phase error rates are below 11%, the point where 1 − 2H(δ) reaches zero.",
    },
    {
      title: "Decoy state quantum key distribution (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0411004",
      publisher: "arXiv (H.-K. Lo, X. Ma and K. Chen)",
      note: "Opened 22 December 2026. Full text: checked the idea of using decoy states to detect eavesdropping on multi-photon pulses, the key-rate bound S ≥ q{−Q_μ f(E_μ) H₂(E_μ) + Q₁[1 − H₂(e₁)]} with q = 1/2 for BB84 and Q₁ = Y₁ μ e^(−μ), the optimal μ of roughly 0.5, and the maximum distance rising from about 30 km for the earlier method to over 140 km with decoys.",
    },
    {
      title: "Practical decoy state for quantum key distribution (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0503005",
      publisher: "arXiv (X. Ma, B. Qi, Y. Zhao and H.-K. Lo)",
      note: "Opened 22 December 2026. Full text: checked the channel model t_AB = 10^(−αl/10), η = t_AB η_Bob, Q_μ = Y₀ + 1 − e^(−ημ), E_μQ_μ = e₀Y₀ + e_detector(1 − e^(−ημ)) with e₀ = 1/2; Table 1 values for GYS (1550 nm, α = 0.21 dB/km, e_detector = 3.3%, Y₀ = 1.7 × 10⁻⁶, η_Bob = 0.045, 2 MHz); f(e) = 1.22; optimal μ about 0.54 for f = 1 and 0.48 for f = 1.22; maximum distance 142.05 km with infinitely many decoys.",
    },
    {
      title: "The security of practical quantum key distribution (full text)",
      url: "https://arxiv.org/pdf/0802.4155",
      publisher: "arXiv (V. Scarani, H. Bechmann-Pasquinucci, N. J. Cerf, M. Dušek, N. Lütkenhaus and M. Peev; Reviews of Modern Physics 81, 1301)",
      note: "Opened 22 December 2026. Full text, Sections I–III.B: checked that intercept-resend gives Eve full information on half the raw key at an error rate Q = 0.25 (Sec. I.B.5); the photon-number-splitting attack on attenuated laser pulses (Sec. II.E.1); α ≃ 0.2 dB/km at 1550 nm with t = 10^(−αℓ/10) (Sec. II.F.1); InGaAs detectors at about 10% efficiency and 10⁻⁵ dark counts per gate (Table I); the one-way secret fraction r = I(A:B) − min(I_EA, I_EB) and the advice to raise the error-correction cost by 10–20% for estimates (Sec. III.B).",
    },
    {
      title: "Secure quantum key distribution over 421 km of optical fiber (full text)",
      url: "https://arxiv.org/pdf/1807.03222",
      publisher: "arXiv (A. Boaron et al.; University of Geneva, ID Quantique and Corning)",
      note: "Opened 22 December 2026. Full text: checked the 2.5 GHz repetition rate, the three-state time-bin protocol with one decoy, MoSi superconducting nanowire detectors at 0.8 K with 40–60% efficiency and 0.1 Hz dark counts, SMF-28 ULL fibre at about 0.16 dB/km (0.17 dB/km with connections), and Table I values: 71.9 dB at 421.1 km, secret key rates 4.9 × 10³ bit/s at 251.7 km, 6.5 bit/s at 404.9 km and 0.25 bit/s at 421.1 km (0.49 bit/s over 12.7 h of transmission), Z-basis QBER 0.5% to 2.1%, privacy-amplification blocks 8.2 × 10⁶ to 2.0 × 10⁵ bits, 22,124 secret bits at 421 km.",
    },
    {
      title: "Corning SMF-28 ULL optical fiber product information",
      url: "https://www.corning.com/media/worldwide/coc/documents/Fiber/SMF-28%20ULL.pdf",
      publisher: "Corning Incorporated (product information sheet, February 2025)",
      note: "Opened 22 December 2026. Checked the maximum attenuation of 0.16–0.17 dB/km at 1550 nm and 0.18–0.19 dB/km at 1625 nm, the effective group index of 1.4620 at 1550 nm, and the February 2025 date (manufacturer’s specification).",
    },
    {
      title: "qiskit_aer.noise.depolarizing_error",
      url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.depolarizing_error.html",
      publisher: "Qiskit Aer documentation (version 0.18.4)",
      note: "Opened 22 December 2026. Checked the signature depolarizing_error(param, num_qubits), the channel E(ρ) = (1 − λ)ρ + λ Tr[ρ] I/2ⁿ, the allowed range 0 ≤ λ ≤ 4ⁿ/(4ⁿ − 1), and that λ = 0 is the identity and λ = 1 the completely depolarising channel; the page is for Qiskit Aer 0.18.4, the installed version.",
    },
  ],
};
