import type { DeepProfile } from "../deepTypes";

export const quantumDigitalSignatures: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 2001 Gottesman–Chuang paper proved, and what it assumed",
      body: [
        "The scheme starts from a fingerprint map: each L-bit classical string k is sent to an n-qubit state |f_k⟩, with n smaller than L, such that any two different strings give states with |⟨f_k|f_k′⟩| ≤ δ for some fixed δ < 1. The private key for one message bit is M independent pairs of random strings (k₀ⁱ, k₁ⁱ). The public key is the matching list of 2M states, and every recipient gets one copy of each.",
        "Two counting arguments carry the security. First, the copies must not give the key away. Holevo’s theorem limits what T copies of an n-qubit state can reveal to Tn bits, so Gottesman and Chuang require T < L/n and, more usefully, L − Tn ≫ 1. Then a forger who holds copies can still guess a given key only with probability about 2^−(L−Tn), and among the 2M keys only about G = 2^−(L−Tn) × 2M can be guessed right. Second, every wrong key fails an honest recipient’s test with probability at least 1 − δ². For a forged bit the paper therefore expects at least (1 − δ²)(M − G) − O(√M) failures at each honest recipient, and choosing the rejection threshold c₂ with (1 − δ²)(M − G) > c₂M makes a forgery succeed only with probability exponentially small in M.",
        "For repudiation the paper splits whatever state Alice distributes into parts that pass the distributed swap test with little difference between Bob and Charlie and parts that rarely pass. It concludes that the probability that Alice makes the two recipients disagree about validity is O(d^−M) for some d > 1, provided the thresholds leave a gap c₂ − c₁ between “1-ACC” and “REJ”.",
      ],
      bullets: [
        "Assumed: perfect devices and channels; the forgery proof takes Alice as honest; at least two participants are honest.",
        "Key distribution: either a trusted centre with authenticated links to everyone, which swap-tests and forwards keys, or direct delivery by Alice followed by a distributed swap test between recipients. Public-key states cannot be broadcast, because broadcasting would mean copying them.",
        "Cost: each recipient holds 2M states of n qubits per message bit; the abstract states O(m) qubits per recipient for an m-bit message.",
        "Signing and verifying use an insecure classical channel. Used and unused keys are discarded after one message.",
      ],
      table: {
        caption: "Fingerprint-state families named in the Gottesman–Chuang paper (values as given there)",
        headers: ["Family", "Key length L", "Qubits n", "Maximum overlap δ"],
        rows: [
          ["Quantum fingerprints (error-correcting-code based)", "O(2ⁿ)", "n", "about 0.9"],
          ["Stabilizer states", "n²/2 + o(n²)", "n", "1/√2 ≈ 0.707"],
          ["Single-qubit states cos(jθ)|0⟩ + sin(jθ)|1⟩, θ = π/2ᴸ", "L", "1", "cos θ"],
        ],
      },
      after: [
        "The table shows the trade-off that governs every quantum public key. To keep L − Tn large, a key must hold many more classical bits than qubits; but packing many keys into few qubits pushes their overlaps δ towards 1, which makes each test weaker. The single-qubit family is the extreme case: with L = 3 the overlap is already cos(π/8) ≈ 0.924, and with L = 20 it would be cos(π/2²⁰), indistinguishable from 1 in any experiment. The fingerprint and stabilizer families keep δ fixed while L grows, which is why the paper prefers them.",
      ],
    },
    {
      heading: "From Lamport’s hash pairs to quantum public keys",
      body: [
        "Gottesman and Chuang present their scheme as a quantum version of Lamport’s one-time signature, and the comparison explains both why QDS works and why it is expensive. In Lamport’s scheme a public value f(k) is a classical string that anyone can copy and check; security assumes that f cannot be inverted, an assumption that has not been proved for any function. In QDS the public value is a quantum state, which cannot be copied, can be handed to only a limited number of people, and gives up little information by Holevo’s bound whatever computer the adversary has.",
        "The price is a probabilistic test. Lamport’s check f(k′) = f(k) is exact, so one pair per bit suffices; a wrong key fails a quantum test only with probability 1 − |⟨f_k|f_k′⟩|², so QDS needs many pairs and a statistical decision, which is where non-repudiation becomes delicate.",
      ],
      table: {
        caption: "Three one-time signature designs compared (QuantumAtlas summary of the cited papers)",
        headers: ["Feature", "Lamport (1979)", "Gottesman–Chuang (2001)", "Memoryless BB84-type (Amiri et al. 2016)"],
        rows: [
          ["Public key for one bit", "f(k₀), f(k₁): two classical values", "2M quantum states |f_k⟩", "Classical measurement records held privately by each recipient"],
          ["What signing reveals", "k_b", "k_b¹ to k_bᴹ", "The strings A_b sent to Bob and to Charlie, each of length L"],
          ["Check", "Recompute f, exact", "Undo the map and measure, probabilistic; count failures", "Count mismatches with records in each half, against s_a or s_v"],
          ["Security rests on", "One-wayness of f (unproven)", "Holevo bound and no-cloning", "Quantum uncertainty about the other recipient’s states, plus symmetrisation"],
          ["Who can verify", "Anyone with the public key", "Holders of the T copies", "Only the recipients who took part in distribution"],
          ["Quantum memory", "None", "Required", "None"],
        ],
      },
    },
    {
      heading: "Worked example traced: a 3-bit key stored in one qubit",
      body: [
        "This example is made for this page and is deliberately small enough to check by hand. It uses the single-qubit family from the table above with L = 3: key value j ∈ {0, 1, …, 7} is stored as |f_j⟩ = cos(jπ/8)|0⟩ + sin(jπ/8)|1⟩. The eight states are spread over half a circle in 22.5° steps, so key 0 is |0⟩, key 4 is |1⟩ and key 2 is (|0⟩ + |1⟩)/√2. The swap-test page on this site uses a mixed two-qubit example, and the Quantum Cryptography lesson works through BB84 key bits; neither looks at signature verification.",
        "Bob holds the public-key state for j = 5, which is −0.3827|0⟩ + 0.9239|1⟩. A signature claims the key is j′. The direct test Gottesman and Chuang describe undoes the map for j′: Bob applies a y rotation by angle −2j′π/8, which takes |f_j′⟩ to |0⟩, and measures. Outcome 1 means failure, with probability 1 − |⟨f_j′|f_j⟩|² = sin²((j − j′)π/8). The alternative is a swap test against a freshly prepared |f_j′⟩, which fails with probability (1 − |⟨f_j′|f_j⟩|²)/2.",
      ],
      table: {
        caption: "Failure probability of one test when Bob holds key 5 (exact values, QuantumAtlas calculation)",
        headers: ["Revealed key j′", "Distance |j − j′|", "|⟨f_j′|f_j⟩|²", "Direct test fails", "Swap test fails"],
        rows: [
          ["5 (correct)", "0", "1", "0", "0"],
          ["4 or 6", "1", "0.8536", "0.1464", "0.0732"],
          ["3 or 7", "2", "0.5", "0.5", "0.25"],
          ["2 or 0", "3", "0.1464", "0.8536", "0.4268"],
          ["1", "4", "0", "1", "0.5"],
        ],
      },
      code: {
        caption: "Toy verification by swap test and by direct test. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "th = np.pi / 8                      # key j maps to cos(j th)|0> + sin(j th)|1>",
          "sim, shots, held = AerSimulator(seed_simulator=7), 20000, 5",
          "for d in range(5):",
          "    sent = held - d                 # key value revealed in the signature",
          "    sw = QuantumCircuit(3, 1)       # swap test: ancilla 0, held copy 1, fresh copy 2",
          "    sw.ry(2 * held * th, 1); sw.ry(2 * sent * th, 2)",
          "    sw.h(0); sw.cswap(0, 1, 2); sw.h(0); sw.measure(0, 0)",
          "    dt = QuantumCircuit(1, 1)       # direct test: undo the map for the sent key",
          "    dt.ry(2 * held * th, 0); dt.ry(-2 * sent * th, 0); dt.measure(0, 0)",
          "    f_sw = sim.run(sw, shots=shots).result().get_counts().get(\"1\", 0) / shots",
          "    f_dt = sim.run(dt, shots=shots).result().get_counts().get(\"1\", 0) / shots",
          "    print(f\"d={d}: swap-test fail {f_sw:.4f} (exact {np.sin(d*th)**2/2:.4f}), \"",
          "          f\"direct fail {f_dt:.4f} (exact {np.sin(d*th)**2:.4f})\")",
          "# Output:",
          "# d=0: swap-test fail 0.0000 (exact 0.0000), direct fail 0.0000 (exact 0.0000)",
          "# d=1: swap-test fail 0.0746 (exact 0.0732), direct fail 0.1462 (exact 0.1464)",
          "# d=2: swap-test fail 0.2530 (exact 0.2500), direct fail 0.4990 (exact 0.5000)",
          "# d=3: swap-test fail 0.4329 (exact 0.4268), direct fail 0.8547 (exact 0.8536)",
          "# d=4: swap-test fail 0.5019 (exact 0.5000), direct fail 1.0000 (exact 1.0000)",
        ],
      },
      after: [
        "The largest gap between simulation and exact value, 0.0061 at distance 3, is within two standard errors for 20,000 shots (one standard error is √(0.4268 × 0.5732/20000) ≈ 0.0035).",
        "Two lessons come out of the table. The swap test is half as sensitive as the direct test, because a swap test passes even orthogonal states half the time; it earns its place in the 2001 scheme only where a recipient must compare two unknown states, as in the distributed check of Alice’s keys. And a neighbouring wrong key fails the direct test only 14.6% of the time, which is why many key pairs are needed.",
        "Now the forger. Suppose Charlie is dishonest and wants Bob to accept the bit Alice did not sign. Charlie holds one copy of each public-key state for that bit. A blind guess of each key fails Bob’s direct test with probability 1/8 × Σ sin²(dπ/8) over d = 0 to 7, which is 0.5. Charlie does better by measuring his copy first. A grid search over projective measurements, each followed by the best guess for each outcome, finds a minimum of 0.25 failures per key, reached by measuring in the basis rotated by 22.5°. A symmetric eight-outcome measurement with elements ¼|f_g⟩⟨f_g| also gives 0.25, and guesses the exact key with probability 0.25 against 0.125 for a blind guess. The calculation does not prove 0.25 is optimal over every strategy; it is the forger used below.",
      ],
    },
    {
      heading: "How many key pairs the toy needs",
      body: [
        "Keys are independent, so the number of failed tests out of M is binomial. Take an illustrative honest failure rate of 0.02 per key (channel and device noise) and the forger’s 0.25 from the previous section. Set the thresholds at c₁ = 1/16 = 0.0625 and c₂ = 3/16 = 0.1875: honest noise sits well below c₁, the forger’s average sits above c₂, and the gap c₂ − c₁ = 0.125 is left for transferability. The table gives exact binomial tail probabilities computed with SciPy.",
      ],
      table: {
        caption: "Toy scheme: honest failure rate 0.02, forger failure rate 0.25, thresholds c₁ = 1/16 and c₂ = 3/16 (QuantumAtlas calculation, 25 December 2026)",
        headers: ["Key pairs M", "1-ACC if failures ≤", "REJ if failures ≥", "Honest signature misses 1-ACC", "Honest signature rejected", "Forgery not rejected", "Forgery reaches 1-ACC"],
        rows: [
          ["16", "1", "3", "3.99 × 10⁻²", "3.69 × 10⁻³", "0.197", "6.35 × 10⁻²"],
          ["64", "4", "12", "9.19 × 10⁻³", "5.12 × 10⁻⁹", "9.35 × 10⁻²", "9.72 × 10⁻⁵"],
          ["256", "16", "48", "2.03 × 10⁻⁵", "1.32 × 10⁻³¹", "7.20 × 10⁻³", "3.02 × 10⁻¹⁵"],
          ["1024", "64", "192", "1.43 × 10⁻¹⁵", "4.50 × 10⁻¹²¹", "7.99 × 10⁻⁷", "2.02 × 10⁻⁵⁶"],
          ["4096", "256", "768", "2.04 × 10⁻⁵⁵", "about 10⁻⁴⁷⁷", "6.53 × 10⁻²²", "3.17 × 10⁻²²⁰"],
        ],
      },
      after: [
        "The slowest-falling column is “forgery not rejected”, because the forger’s mean failure fraction 0.25 is only 0.0625 above c₂. That margin, not the honest noise, sets how many keys are needed: about 1,000 pairs for a one-in-a-million forgery chance and about 4,000 for 10⁻²¹. Each recipient then holds 2M = 8,192 single-qubit states for one message bit at M = 4096. The M = 4096 honest-rejection value is below the smallest double-precision number, so it is given from the leading binomial term.",
        "The toy is not secure as it stands, and the reason is instructive. With L = 3 and two recipients each holding a copy (T = 2, n = 1), L − Tn = 1, far from the paper’s requirement L − Tn ≫ 1. A coalition or an adversary holding both copies would learn nearly the whole key. Real schemes need key families with many more classical bits than qubits and with δ bounded away from 1, which is exactly what the fingerprint and stabilizer families in the first table provide.",
      ],
    },
    {
      heading: "Dropping quantum memory, then trusted quantum channels",
      body: [
        "Dunjko, Wallden and Andersson (posted September 2013, Physical Review Letters 112, 040502, 2014) removed the requirement that recipients store states. In their abstract all quantum processing is done with linear optics and no quantum memory is used, while the three guarantees of unforgeability, no tampering and non-repudiation are kept for one sender and several recipients.",
        "Collins, Donaldson, Dunjko, Wallden, Clarke, Andersson, Jeffers and Buller reported an implementation in Physical Review Letters 113, 040502 (July 2014). Sender and receivers were about five metres of fibre apart; the source was a temperature-stabilised pulsed laser at 850.17 nm clocked at 100 MHz, preparing coherent states with one of four phases (0, π/2, π, 3π/2); and the receivers used silicon single-photon detectors with 40.5% efficiency. The authors identified the 80.9% fringe visibility of the detection setups as the main source of failures. At their security level of 0.01% (failure probabilities below 10⁻⁴) they report a required signature length of L = 5.10 × 10¹³ states to sign a half-bit with the measured parameters, with projections of 1.14 × 10¹⁰ at a lower photon number and 1.19 × 10⁹ without the multiport, and a projected rate of 1.4 signed bits per second for a 3.3 GHz system. At 100 MHz, 5.10 × 10¹³ pulses take about 5.9 days per half-bit (our arithmetic).",
        "Amiri, Wallden, Kent and Andersson (posted July 2015, Physical Review A 93, 032325, 2016) then removed the assumption that the quantum channels are secure or authenticated. In their protocol Bob and Charlie each run the quantum part of decoy-state BB84 with Alice, with Bob or Charlie as the sender of the quantum states, and skip error correction and privacy amplification, so that the resulting strings are correlated with Alice’s but not secret from her. Bob and Charlie then exchange half of their bits, with positions, over a secret classical channel. To sign bit m, Alice sends (m, A_m^B, A_m^C); a recipient counts mismatches separately in the half that came from Alice and the half forwarded by the other recipient and accepts a direct message if both rates are below s_a, and a forwarded one if both are below s_v.",
      ],
      bullets: [
        "Threshold order required by Amiri et al.: e_X^U < s_a < s_v < p_E, where e_X^U is the upper bound on the honest error rate and p_E is the smallest error rate a forger must make.",
        "Honest abort probability at most 2ε_PE, where ε_PE is the parameter-estimation failure probability.",
        "Forgery probability at most a + ε_F + 8ε_PE, where ε_F depends on the smooth min-entropy that the decoy-state analysis bounds.",
        "Repudiation probability at most 2exp[−(s_v − s_a)²L/4].",
        "Assumptions: at most one dishonest party; authenticated classical channels from Alice to each recipient; a secret classical channel between Bob and Charlie.",
      ],
    },
    {
      heading: "Signature length against security level in the Amiri et al. estimate",
      body: [
        "Amiri and coauthors give a rough, unoptimised estimate for a 50 km link using the experimental parameters of an earlier QKD system: an estimated error rate of 2.87% with upper bound e_X^U = 4.02%, p_E = 6.96%, s_a = 4.99% and s_v = 5.96%. With L = 7.71 × 10⁵ they report bounds of 2.00 × 10⁻⁵ for honest abort, 1.00 × 10⁻⁴ for forgery and 2.97 × 10⁻⁸ for repudiation, and about 6.3 × 10⁸ quantum states sent per signed bit, which is about 817 states per kept signature bit (our division). They contrast this with the O(10¹⁰) states over 1 km of earlier schemes and attribute the gain to the recipients, rather than Alice, sending the quantum states.",
        "Their repudiation bound can be checked directly. With the rounded thresholds the gap is s_v − s_a = 0.0097, and 2exp(−0.0097² × 7.71 × 10⁵/4) = 2.66 × 10⁻⁸; the small difference from the reported 2.97 × 10⁻⁸ is consistent with the thresholds having been rounded to two decimals in percent. Inverting the bound, L = 4ln(2/ε)/(s_v − s_a)² gives the length needed for a repudiation probability ε. The table shows how quickly L grows as the threshold gap shrinks. Only the repudiation term is computed here; the forgery term needs the min-entropy estimate from the decoy-state analysis, which this page did not recompute.",
      ],
      table: {
        caption: "Signature length needed for a repudiation bound, from 2exp[−(s_v − s_a)²L/4] (QuantumAtlas calculation; gap 0.0097 is the Amiri et al. 50 km example, other gaps are illustrations)",
        headers: ["Threshold gap s_v − s_a", "Target ε = 10⁻⁴", "Target ε = 10⁻⁸", "Target ε = 10⁻¹⁰", "Target ε = 10⁻²⁰"],
        rows: [
          ["0.005", "1.59 × 10⁶", "3.06 × 10⁶", "3.80 × 10⁶", "7.48 × 10⁶"],
          ["0.0097", "4.21 × 10⁵", "8.13 × 10⁵", "1.01 × 10⁶", "1.99 × 10⁶"],
          ["0.02", "9.90 × 10⁴", "1.91 × 10⁵", "2.37 × 10⁵", "4.67 × 10⁵"],
          ["0.05", "1.59 × 10⁴", "3.06 × 10⁴", "3.80 × 10⁴", "7.48 × 10⁴"],
        ],
      },
      after: [
        "Halving the gap quadruples L, while tightening ε from 10⁻¹⁰ to 10⁻²⁰ only doubles it. The gap is squeezed from both sides: s_a must sit above the honest error rate and s_v below the error rate a forger must cause, so a noisier channel or a smaller forger penalty shrinks it. In the 50 km example the signature for one bit is two strings of 7.71 × 10⁵ bits, 1.542 × 10⁶ bits or 192,750 bytes (our arithmetic), for a single message bit.",
      ],
    },
    {
      heading: "Reported experiments, 2014 to 2023",
      body: [
        "Every entry below is the authors’ reported result; conversions to time per bit are marked as our arithmetic. Yin and coauthors’ 102 km paper (posted August 2016, Physical Review A 95, 032334, 2017) describes itself as the first QDS experiment without any secure channel, and states that earlier experiments reached only several kilometres. They used decoy-state BB84 states from lasers at 75 MHz, 102 km of fibre from Alice to each of Bob and Charlie, and thresholds T_a = 0.7% and T_v = 2.2% against sampled bit error rates of 0.40% to 0.51%. Two groups of states, one for each possible bit value, sign one future bit; their table lists 33,420 s of data per group at 102 km. At 51 km they signed the 32-bit message “USTC” in 64 groups of 180 s, 360 s per bit, which the authors themselves say “currently seems to be not so practical”, expecting more than two orders of magnitude from optimisation and six-state encoding.",
        "Roberts, Lucamarini, Yuan, Shields, Curty, Andersson and coauthors (2017) built signatures on keys from measurement-device-independent QKD and from standard QKD. They report key rates of about 10⁴ bit/s for MDI-QKD over 50 km and about 10⁶ bit/s for QKD over 25 km, an overall failure probability below 10⁻¹⁰, and one signed bit every 45 s with MDI-QKD keys and every 72 ms with QKD keys. Yin and coauthors’ later network paper (posted July 2021, revised June 2022) changed the unit of signing from a bit to a document, using secret sharing, one-time universal₂ hashing and a one-time pad.",
      ],
      table: {
        caption: "Published QDS demonstrations and estimates (authors’ reported values unless marked)",
        headers: ["Year", "Authors", "Setting", "Security level reported", "Cost or rate", "What it showed"],
        rows: [
          ["2014", "Collins et al.", "About 5 m fibre, phase-encoded coherent states, 100 MHz", "Below 10⁻⁴", "L = 5.10 × 10¹³ states per half-bit (about 5.9 days at 100 MHz, our arithmetic)", "QDS without quantum memory runs; far too slow as measured"],
          ["2016", "Amiri et al. (estimate)", "50 km, parameters from an earlier QKD system", "Abort 2.0 × 10⁻⁵, forgery 1.0 × 10⁻⁴, repudiation 3.0 × 10⁻⁸", "L = 7.71 × 10⁵; about 6.3 × 10⁸ states per bit", "Untrusted quantum channels and BB84 hardware suffice"],
          ["2017", "Yin et al.", "102 km fibre to each recipient, decoy-state BB84, 75 MHz", "ε_sec below 10⁻⁵", "2 × 33,420 s per bit at 102 km (our multiplication); 360 s per bit at 51 km", "Long-distance signing without secure quantum channels; 32-bit message at 51 km"],
          ["2017", "Roberts et al.", "MDI-QKD over 50 km; QKD over 25 km", "Below 10⁻¹⁰", "One bit per 45 s (MDI-QKD keys); one bit per 72 ms (QKD keys)", "Detector side channels removed in the MDI version; rates follow key rates"],
          ["2021–2022", "Yin et al.", "Multi-user quantum network", "Bound of 10⁻¹⁹", "384-bit key per document up to 2⁶⁴ bits; more than 10⁸ times more efficient for 1 Mb", "Signing whole documents by hashing instead of bit by bit"],
        ],
      },
      after: [
        "The experiments show steady gains in distance and rate, but each signs messages among three fixed parties with keys distributed shortly before use. None shows a signature verified outside that group months later, which a contract or certificate needs.",
      ],
    },
    {
      heading: "Against ML-DSA, SLH-DSA and hash-based one-time signatures",
      body: [
        "The practical competitor for any long-lived signature is a post-quantum scheme. NIST published FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) on 13 August 2024. FIPS 204 states that ML-DSA is designed to be strongly existentially unforgeable under chosen-message attack and that its signatures give integrity, authentication and non-repudiation to a third party. FIPS 205 states that SLH-DSA’s security relies on the presumed difficulty of finding preimages for hash functions, together with related hash properties, and builds it from the few-time scheme FORS and the multi-time scheme XMSS, which in turn uses the one-time scheme WOTS+ under Merkle trees: Lamport’s 1979 idea, made reusable.",
        "The sizes below are from the FIPS tables. For SLH-DSA, the FIPS 205 formula (1 + k(1 + a) + h + d·len)·n bytes with len = 2n + 3 reproduces all six listed signature sizes (our check). The QDS row uses the Amiri et al. 50 km example.",
      ],
      table: {
        caption: "Signature and public-key sizes (FIPS 204 Table 2 and FIPS 205 Table 2; QDS row is QuantumAtlas arithmetic from Amiri et al. 2016)",
        headers: ["Scheme", "Security basis", "Public key", "Signature", "Signs"],
        rows: [
          ["ML-DSA-44 (category 2)", "Module lattices", "1,312 bytes", "2,420 bytes", "Any message, many times"],
          ["ML-DSA-87 (category 5)", "Module lattices", "2,592 bytes", "4,627 bytes", "Any message, many times"],
          ["SLH-DSA-128s (category 1)", "Hash functions", "32 bytes", "7,856 bytes", "Any message, many times"],
          ["SLH-DSA-256f (category 5)", "Hash functions", "64 bytes", "49,856 bytes", "Any message, many times"],
          ["QDS, Amiri et al. 50 km", "Quantum physics plus authenticated channels", "No public key; private records at two recipients", "192,750 bytes", "One bit, once, to two fixed recipients"],
        ],
      },
      after: [
        "For a single bit, the QDS signature in this estimate is about 80 times the size of an ML-DSA-44 signature that covers a whole document (our ratio 79.6), and it needed hundreds of millions of photon pulses to set up. Document-hashing QDS removes most of this gap in signature size but not the structural one: post-quantum signatures can be checked by anyone with a public key, and QDS cannot. What QDS offers in return is security that would survive a mathematical attack on lattices or hash functions, an advantage that matters only for parties already connected by quantum links.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum-signature headline",
      body: [
        "Open questions include bringing the cost per signed document down to QKD key rates without weakening the multi-party guarantees, extending signatures to many recipients and to recipients who join after distribution, and covering imperfect sources and detectors in the proofs beyond the measurement-device-independent case.",
      ],
      bullets: [
        "Ask what is signed: one bit, a short message or a hashed document. Rates in bits per second for one-bit schemes and in documents per second for hashing schemes are not comparable.",
        "Ask for the security level actually achieved, such as 10⁻⁴, 10⁻⁵ or 10⁻¹⁰, and whether it covers forgery, repudiation and honest abort together.",
        "Ask which channels are assumed secure or authenticated, and whether keys come from full QKD; in that case the signature rate is bounded by the key rate.",
        "Ask whether the distance is spooled fibre in a laboratory or deployed fibre, and how many parties took part.",
        "Treat “unconditionally secure” as “no computational assumption”, not as “no assumption”.",
        "Compare against ML-DSA and SLH-DSA, which anyone can deploy today, rather than against RSA.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Digital Signatures", url: "https://arxiv.org/pdf/quant-ph/0105032", publisher: "arXiv (D. Gottesman, I. Chuang), May 2001", note: "Opened 25 December 2026. Read the full PDF: the fingerprint map with overlap δ, M key pairs per bit, thresholds c₁ and c₂ with 1-ACC, 0-ACC and REJ, the T < L/n Holevo limit, the forgery bound with G = 2^−(L−Tn) × 2M, the O(d^−M) repudiation claim, the three state families, the key-distribution options with distributed swap tests, and the comparison with Lamport signatures." },
    { title: "Constructing Digital Signatures from a One Way Function", url: "https://www.microsoft.com/en-us/research/publication/constructing-digital-signatures-one-way-function/", publisher: "Microsoft Research (L. Lamport, report CSL-98, October 1979)", note: "Opened 25 December 2026. Checked the report number and date, and Lamport’s note that the scheme improved on Rabin’s 1978 scheme and that his earlier version needed about 64 bits of published key per signed bit." },
    { title: "Quantum Digital Signatures without quantum memory", url: "https://www.arxiv.org/abs/1309.1375", publisher: "arXiv (V. Dunjko, P. Wallden, E. Andersson); Physical Review Letters 112, 040502 (2014)", note: "Opened 25 December 2026. Abstract page only: checked the authors, the September 2013 posting, the journal reference, and the claims that no quantum memory is needed and that all quantum processing uses linear optics." },
    { title: "Realization of Quantum Digital Signatures without the requirement of quantum memory", url: "https://arxiv.org/pdf/1311.5760", publisher: "arXiv (R. J. Collins et al.); Physical Review Letters 113, 040502 (2014)", note: "Opened 25 December 2026. Read the full PDF: the 850.17 nm laser at 100 MHz, four phase states, about five metres of fibre, 40.5% detector efficiency, 80.9% visibility as the main failure source, the 0.01% security level, L = 5.10 × 10¹³ per half-bit and the projections of 1.14 × 10¹⁰, 1.19 × 10⁹ and 1.4 bits per second at 3.3 GHz. Journal details checked on the University of Strathclyde repository record." },
    { title: "Secure quantum signatures using insecure quantum channels", url: "https://arxiv.org/pdf/1507.02975", publisher: "arXiv (R. Amiri, P. Wallden, A. Kent, E. Andersson); Physical Review A 93, 032325 (2016)", note: "Opened 25 December 2026. Read the full PDF: the distribution and messaging stages, symmetrisation, the threshold order e_X^U < s_a < s_v < p_E, the abort, forgery and repudiation bounds including 2exp[−(s_v − s_a)²L/4], and the 50 km estimate with L = 7.71 × 10⁵ and about 6.3 × 10⁸ states per bit. DOI checked on the abstract page." },
    { title: "Experimental Quantum Digital Signature over 102 km", url: "https://arxiv.org/pdf/1608.01086", publisher: "arXiv (H.-L. Yin et al.); Physical Review A 95, 032334 (2017)", note: "Opened 25 December 2026. Read the full PDF: 102 km to each recipient, 75 MHz lasers, decoy-state encoding, ε_sec below 10⁻⁵, thresholds 0.7% and 2.2%, two groups per signed bit, 33,420 s per group at 102 km, 360 s per bit at 51 km and the 32-bit “USTC” message. Journal reference checked on the abstract page." },
    { title: "Experimental measurement-device-independent quantum digital signatures", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5653667/", publisher: "PubMed Central (G. L. Roberts et al., 2017)", note: "Opened 25 December 2026. Checked the authors, the October 2017 publication, the MDI-QKD (50 km) and QKD (25 km) settings, key rates of about 10⁴ and 10⁶ bit/s, failure probability below 10⁻¹⁰, and one signed bit per 45 s and per 72 ms." },
    { title: "Experimental quantum secure network with digital signatures and encryption", url: "https://arxiv.org/abs/2107.14089", publisher: "arXiv (H.-L. Yin et al.), DOI 10.1093/nsr/nwac228", note: "Opened 25 December 2026. Abstract page only: checked the July 2021 posting and June 2022 revision, the use of secret sharing, one-time universal₂ hashing and a one-time pad, the 384-bit key for documents up to 2⁶⁴ bits, the 10⁻¹⁹ bound and the reported more than 10⁸ efficiency gain for a one-megabit document." },
    { title: "FIPS 204: Module-Lattice-Based Digital Signature Standard", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf", publisher: "NIST, August 2024", note: "Opened 25 December 2026. Checked the 13 August 2024 date, Table 2 key and signature sizes for ML-DSA-44, -65 and -87, the security categories 2, 3 and 5, and the statements on strong unforgeability and non-repudiation." },
    { title: "FIPS 205: Stateless Hash-Based Digital Signature Standard", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf", publisher: "NIST, August 2024", note: "Opened 25 December 2026. Checked the 13 August 2024 date, Table 2 parameters and sizes for the six parameter-set families, the signature-size formula, the construction from FORS, XMSS and WOTS+, and that security relies on hash-function preimage resistance." },
  ],
};
